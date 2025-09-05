import Image from "next/image";
import Link from "next/link";

export default function Hero() {

    return (
        <section className='flex max-lg:items-center flex-col gap-14 py-5'>
            <h1 className='max-w-[32rem] lg:w-10/12 text-3xl lg:self-center max-lg:text-center'>
                <span className='font-black tracking-wide'>
                    Welcome on fullstack blog app!
                </span>
                <span>
                    {" "}Find everything you&apos;re looking for.
                </span>
            </h1>
            <div className='flex max-lg:flex-col max-lg:items-center gap-10'>
                <Image className='object-center rounded-md' width={325} height={150} src={"/p1.jpeg"} alt="Picture of a city over a sea" />
                <div className='flex items-start justify-center flex-col gap-10'>
                    <h2 className='font-bold text-xl'>Lorem ipsum dolor sit amet.</h2>
                    <p className='max-w-[28rem] max-md:text-sm'>
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Ullam dolorum vero, officia animi ipsam modi, voluptatum similique at quisquam aspernatur est perspiciatis eveniet soluta labore nisi totam fugit sint unde?
                    </p>
                    <Link className='px-3 py-1.5 rounded-md bg-blue-700 hover:scale-105 active:scale-95 transition-transform duration-150' href={"/blog"}>
                        See all posts
                    </Link>
                </div>
            </div>
        </section>
    )
}