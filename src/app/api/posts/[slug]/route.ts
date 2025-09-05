import prisma from "@/utils/prisma"
import { NextRequest, NextResponse } from "next/server"

export async function GET(req: NextRequest) {
  const endpoint = req.url.lastIndexOf("/")

  const slug = req.url.slice(endpoint + 1, req.url.length)

  try {
    const post = await prisma.post.update({
      where: { slug },
      data: { views: { increment: 1 } },
      include: { user: true },
    })

    return NextResponse.json(post)
  } catch (error) {
    return new NextResponse(
      JSON.stringify({ message: "Failed while fetching post" }),
      { status: 500 }
    )
  }
}
