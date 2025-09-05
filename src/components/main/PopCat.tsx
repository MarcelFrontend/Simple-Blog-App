import Image from "next/image"
import Link from "next/link"
import MainText from "@/components/MainText";
import { Category } from "@prisma/client";

async function getPopularCategories() {
    const catResp = await fetch("http://localhost:3000/api/categories?filter=popular", {
        cache: "no-store"
    })

    if (!catResp.ok) {
        throw new Error("Failed while fetching categories");
    }

    return catResp.json()
}

export default async function PopularCategories() {
    const popularCategories: Category[] = await getPopularCategories()
    
    return (
        <div className='flex items-center flex-col gap-7'>
            <MainText text={"Popular Categories"} extraStyles="self-start" />
            <ul className='w-11/12 flex max-xl:flex-wrap max-xl:justify-center xl:justify-around gap-7'>
                {popularCategories.map((categorie, index) => (
                    <Link
                        className={`flex items-center justify-center gap-3 px-8 py-2.5 rounded-sm border-2 hover:scale-105 active:scale-95 transition-transform duration-200 shadow-[inset_0px_0px_5px_1px_rgb(30,30,30)] ${categorie.title}`}
                        key={index}
                        href={`/blog?cat=${categorie.title}`}>
                        {categorie.img && (
                            <Image className='size-6 rounded-full object-center'
                                src={categorie.img} width={32} height={16} alt="" />
                        )}
                        <span>
                            {categorie.title[0].toUpperCase() + categorie.title.slice(1)}
                        </span>
                    </Link>
                ))}
            </ul>
        </div>
    )
}