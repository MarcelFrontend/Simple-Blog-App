import Link from "next/link";

export default function ReadMore({ linkTo }: { linkTo: string }) {
    return (
        <Link href={linkTo} className='max-lg:mt-2 px-3 lg:px-4 py-1.5 lg:py-2 max-lg:text-sm bg-gray-700 rounded-md cursor-pointer hover:scale-105 active:scale-95 transition-transform duration-150'>
            Read More
        </Link>
    )
}