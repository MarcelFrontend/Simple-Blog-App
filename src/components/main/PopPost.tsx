import { Post, User } from "@prisma/client";
import Link from "next/link";

export default function PopularPost({ post }: { post: Post & { user: User } }) {

    return (
        <Link href={`/posts/${post.slug}`}
            className='w-full md:w-76 lg:w-full flex items-start flex-col gap-4 p-5 bg-gray-900 rounded-2xl border-2 border-blue-950 shadow-[inset_0px_0px_20px_2px_rgba(0,0,0,.2)]'
        >
            <span className='px-5 py-1 font-bold bg-orange-800 rounded-full'>
                {post.catSlug[0].toUpperCase() + "" + post.catSlug.slice(1)}
            </span>
            <div className='h-full flex justify-between flex-col gap-5'>
                <p className='font-bold text-2xl'>
                    {post.title}
                </p>
                <div>
                    <span className='font-bold'>
                        {post.user.name}
                    </span>
                    <span>
                        {" - "} {String(post.createdAt).slice(0, 10).replaceAll("-", ".")}
                    </span>
                </div>
            </div>
        </Link>
    )
}