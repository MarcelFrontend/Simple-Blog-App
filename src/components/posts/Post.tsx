import Image from "next/image";
import MainText from "@/components/MainText";
import ReadMore from "../ReadMore";
import { Post } from "@prisma/client";
import { storage } from "@/utils/appwrite";


export default function PostEl({ extraStyles, post }: { extraStyles?: string, post: Post }) {

    const firstParagraph = JSON.parse(post.desc)[0].text
    const url = storage.getFileView(
        process.env.NEXT_PUBLIC_APPWRITE_BUCKET!,
        post.img!
    ).toString()

    return (
        <li className={`h-fit flex sm:gap-5 max-md:bg-blue-950/25 max-md:border-4 border-blue-900/50 rounded-lg max-md:overflow-hidden ${extraStyles ? extraStyles : "max-w-sm md:max-w-xs xl:max-w-full flex-col xl:flex-row"}`}>
            <Image className='size-96 object-cover sm:rounded-sm' src={url} width={425} height={100} alt="Error while getting image" />
            <div className='grow-1 flex items-center lg:items-start justify-around flex-col gap-2 p-6 max-lg:py-5 md:bg-blue-950/25 md:border-4 border-blue-900/50 rounded-lg shadow-[inset_0px_0px_20px_1px_rgba(10,10,10,0.3)]'>
                <div>
                    <span>
                        {String(post.createdAt).replaceAll("-", ".").slice(0, 10)}
                        {" - "}
                    </span>
                    <span className='text-red-300 uppercase tracking-wider font-bold'>
                        {post.catSlug}
                    </span>
                </div>
                <MainText text={post.title} extraStyles="text-lg lg:text-lg xl:text-3xl" />
                <p className='text-base max-md:text-sm px-4 max-lg:my-2 text-gray-300'>
                    {firstParagraph.length > 200 ? firstParagraph.slice(0, 75) : firstParagraph}...
                </p>
                <ReadMore linkTo={`/posts/${post.slug}`} />
            </div>
        </li>
    )
}