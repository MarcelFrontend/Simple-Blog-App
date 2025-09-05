import { getAuthSession } from "@/utils/auth"
import prisma from "@/utils/prisma"
import { NextRequest, NextResponse } from "next/server"
import { Prisma } from "@prisma/client"
import { storage } from "@/utils/appwrite"
import { ID } from "appwrite"

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)

  const page = Number(searchParams.get("page")) || 1
  const cat = searchParams.get("cat")
  const filter = searchParams.get("filter")

  const POST_PER_PAGE = 6

  let query: Prisma.PostFindManyArgs = {
    where: {},
    take: POST_PER_PAGE,
    skip: POST_PER_PAGE * (page - 1),
    orderBy: { createdAt: "desc" },
  }

  if (cat) {
    query = {
      ...query,
      where: { ...query.where, catSlug: cat }
    }
  }

  if (filter === "popular") {
    query = { ...query, orderBy: { views: "desc" } }
  }
  if (filter === "recent") {
    query = { ...query, orderBy: { createdAt: "desc" } }
  }

  try {
    const [posts, count] = await prisma.$transaction([
      prisma.post.findMany({ ...query, include: { user: true } }),
      prisma.post.count({ where: query.where }),
    ])

    return NextResponse.json({ posts, count })
  } catch (error) {
    return new NextResponse(
      JSON.stringify({ message: "Failed while fetching posts" }),
      { status: 500 }
    )
  }
}


export async function POST(req: NextRequest) {
  const session = await getAuthSession();

  if (!session || !session.user) {
    return new NextResponse(
      JSON.stringify({ message: "Not Authenticated!" }),
      { status: 401 }
    );
  }

  try {
    const formData = await req.formData()

    const slug = formData.get("slug") as string
    const title = formData.get("title") as string
    const desc = formData.get("desc") as string
    const catSlug = formData.get("catSlug") as string
    const imgFile = formData.get("img") as File

    const fileId = ID.unique()

    const post = await prisma.post.create({
      data: {
        slug,
        title,
        desc,
        catSlug,
        userEmail: session.user.email!,
        img: fileId
      },
    })

    await storage.createFile(
      process.env.NEXT_PUBLIC_APPWRITE_BUCKET!,
      fileId,
      imgFile
    );

    return NextResponse.json(post);
  } catch (error) {
    console.error(error);
    return new NextResponse(
      JSON.stringify({ message: "Failed while sending a post" }),
      { status: 500 }
    );
  }
}