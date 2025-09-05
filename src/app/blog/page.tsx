import Pagination from "@/components/main/Pagination"
import PostEl from "@/components/posts/Post"
import { Post } from "@prisma/client"

const POST_PER_PAGE = 6

async function getPosts(page: number, cat?: string) {
    const params = new URLSearchParams()
    params.set("page", page.toString())
    if (cat) params.set("cat", cat)

    const res = await fetch(`http://localhost:3000/api/posts?${params.toString()}`, {
        cache: "no-store",
    })
    if (!res.ok) throw new Error("Failed to fetch posts")
    return res.json()
}

export default async function Page({ searchParams }: { searchParams: Promise<{ page?: string; cat?: string }> }) {
    const { page: pageParam, cat } = await searchParams
    const page = Number(pageParam) || 1

    const { posts, count } = await getPosts(page, cat)

    const hasPrev = page > 1
    const hasNext = page < Math.ceil(count / POST_PER_PAGE)

    return (
        <section className="w-11/12 flex flex-col gap-10 pt-10">
            <ul className="grid max-lg:justify-items-center grid-cols-1 min-[862px]:grid-cols-2 lg:grid-cols-1 gap-5">
                {posts.map((post: Post) => (
                    <PostEl extraStyles="max-lg:w-sm flex-col lg:flex-row" key={post.id} post={post} />
                ))}
            </ul>
            <Pagination page={page} hasPrev={hasPrev} hasNext={hasNext} cat={cat} />
        </section>
    )
}
