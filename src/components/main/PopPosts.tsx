import MainText from "@/components/MainText"
import PopularPost from "./PopPost"
import { Post, User } from "@prisma/client"

async function getPosts() {
    const res = await fetch("http://localhost:3000/api/posts?filter=popular", {
        cache: "no-store",
    })

    if (!res.ok) {
        throw new Error("Failed while fetching posts")
    }

    return res.json()
}

export default async function PopularPosts() {
    const fetchedPopularPosts = await getPosts()

    return (
        <div className='flex items-center flex-col gap-10'>
            <MainText text={"Popular Posts"} extraStyles="self-start" />
            <ul className="w-11/12 grid justify-items-center grid-cols-1 md:grid-cols-2 gap-5">
                {fetchedPopularPosts.posts.map((post: Post & { user: User }) => (
                    <PopularPost key={post.id} post={post} />
                ))}
            </ul>
        </div>
    )
}
