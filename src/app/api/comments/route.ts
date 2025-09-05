import prisma from "@/utils/prisma"
import { NextRequest, NextResponse } from "next/server"


export const GET = async (req: NextRequest) => {
    const { searchParams } = new URL(req.url)

    const postSlug = searchParams.get("postSlug")

    try {
        const comments = await prisma.comment.findMany({
            where: {
                ...(postSlug && { postSlug }),
            },
            include: { user: true }
        })

        return new NextResponse(JSON.stringify(comments))
    } catch (error) {
        return new NextResponse(JSON.stringify({ message: "Error while fetching comments" }))
    }
}