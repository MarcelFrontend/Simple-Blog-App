import prisma from "@/utils/prisma"
import { NextResponse } from "next/server"

export async function GET(req: Request) {
    const { searchParams } = new URL(req.url)
    const filter = searchParams.get("filter")

    try {
        let categories

        if (filter === "popular") {
            categories = await prisma.category.findMany({
                include: {
                    Posts: true
                },
                orderBy: {
                    Posts: { _count: "desc" }
                },
            })
        } else {
            categories = await prisma.category.findMany()
        }

        return NextResponse.json(categories)
    } catch (error) {
        return new NextResponse(
            JSON.stringify({ message: "Something went wrong while fetching categories" }),
            { status: 500 }
        )
    }
}
