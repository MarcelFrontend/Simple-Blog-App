"use client"
import useSWR from "swr";
import Image from "next/image";
import { useState } from "react";
import { useSession } from "next-auth/react";

type UserT = {
    email: string
    emailVerified: null | boolean
    id: string
    image: string
    name: string
}

type CommentT = {
    createdAt: string
    desc: string
    id: string
    postSlug: string
    user: UserT
}

const fetcher = async (url: string) => {
    const res = await fetch(url);

    const data = await res.json();

    if (!res.ok) {
        const error = new Error(data.message);
        throw error;
    }

    return data;
};

function Comment({ commentData }: { commentData: CommentT }) {
    const [expanded, setExpanded] = useState(false)

    return (
        <div className='relative w-fit lg:w-10/12 flex flex-col gap-4 lg:gap-2 bg-gray-800/75 rounded-md pl-3 pr-10 py-3 lg:p-3'>
            <div className='flex items-center gap-3'>
                <Image
                    className="select-none rounded-full object-cover"
                    style={{
                        clipPath: "circle()"
                    }}
                    src={commentData.user.image}
                    alt={`${commentData.user.name} picture`}
                    width={45}
                    height={45}
                />
                <div className='flex flex-col text-gray-400'>
                    <span className='font-bold tracking-wide'>
                        {commentData.user.name}{" "}
                    </span>
                    <span className='text-sm'>
                        {/* {new Date(commentData.createdAt).toLocaleDateString()} */}
                        {commentData.createdAt.slice(0, 10).replaceAll("-", ".")}
                    </span>
                </div>
            </div>
            <p className='max-sm:text-sm xl:pl-10 leading-[1.3rem]'>
                {commentData.desc}
            </p>
            {commentData.desc.length > 375 && (
                <button onClick={() => setExpanded(prev => !prev)}
                    className='w-fit self-end cursor-pointer text-gray-400 hover:text-gray-300 transition-colors duration-150 '>
                    Expend
                </button>
            )}
        </div>
    )
}

export default function Comments({ postSlug }: { postSlug: string }) {
    const [comment, setComment] = useState("")
    const { status } = useSession()

    const { data, mutate, isLoading } = useSWR(
        `http://localhost:3000/api/comments?postSlug=${postSlug}`,
        fetcher
    )

    const handleSubmit = async () => {
        if (comment.length > 0) {

            await fetch(`http://localhost:3000/api/comments`, {
                method: "POST",
                body: JSON.stringify({ comment, postSlug })
            })
            mutate()
        } else {
            alert("Comment can't be empty")
        }
    }

    return (
        <div className='flex flex-col gap-5'>
            {status === "authenticated" &&
                (
                    <div className="flex items-center gap-5">
                        <textarea placeholder="Write a comment..." onChange={(e) => setComment(e.target.value)}
                            className="grow min-w-20 min-h-10 max-w-full max-h-32 px-4 py-2 bg-gray-800 rounded-md"
                        />
                        <button onClick={handleSubmit} className="cursor-pointer px-5 py-2 text-xl font-black rounded-sm bg-gray-600 hover:bg-gray-700 active:bg-gray-800 transition-colors duration-150">
                            Send
                        </button>
                    </div>
                )}
            <ul>
                {isLoading ?
                    <span>Loading comments...</span>
                    :
                    data ? (
                        data.map((comment: CommentT) => <li key={comment.id}>
                            <Comment commentData={comment} />
                        </li>
                        )
                    ) :
                        <div>No comments under this post</div>
                }
            </ul>
        </div>
    )
}