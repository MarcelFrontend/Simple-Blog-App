import { Post } from "@prisma/client";
import MainText from "../MainText";
import RecentPost from "../posts/Post";

async function getRecentPosts() {
    const resp = await fetch(`http://localhost:3000/api/posts?filter=recent`, {
        cache: "no-store"
    })

    if (!resp.ok) {
        throw new Error("Error while fetching recent posts");
    }

    return resp.json()
}

export default async function RecentPosts({ extraStyles }: { extraStyles?: string }) {

    const recentPosts = await getRecentPosts()

    return (
        <div className={`flex items-center flex-col gap-6 ${extraStyles ? extraStyles : ""}`}>
            <MainText text={"Recent Posts"} extraStyles="self-start" />
            {recentPosts.posts.length > 0 ? (
                <ul className='w-11/12 grid max-sm:justify-items-center grid-cols-1 sm:grid-cols-2 xl:grid-cols-1 gap-5 xl:gap-14'>
                    {recentPosts.posts.map((post: Post) => <RecentPost key={post.id} post={post} />)}
                </ul>
            ) : (
                <p>No recent posts found</p>
            )}
        </div>
    )
}