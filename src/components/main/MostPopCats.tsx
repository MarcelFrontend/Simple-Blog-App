import { Category } from "@prisma/client";
import Link from "next/link";

async function getCategories() {
    const fetchedCategories = await fetch("http://localhost:3000/api/categories", {
        cache: "no-store"
    })

    if (!fetchedCategories.ok) {
        throw new Error("Failed while fetching categories");
    }

    return fetchedCategories.json()
}

export default async function MostPopCats() {
    const categories: Category[] = await getCategories()

    return (
        <ul className='flex justify-center flex-wrap gap-x-2 gap-y-2.5'>
            {categories.map((tag: Category) => (
                <Link
                    className={`flex items-center justify-center gap-3 px-4 py-2 rounded-sm hover:scale-105 active:scale-95 transition-transform duration-200 ${tag.slug}`}
                    key={tag.title}
                    href={`/posts?cat=${tag.slug}`}>
                    <span>
                        {tag.title}
                    </span>
                </Link>
            ))}
        </ul>
    )
}