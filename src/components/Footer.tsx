import Image from "next/image"
import Link from "next/link"

const socialMediaLinks = [
    "facebook.png",
    "instagram.png",
    "tiktok.png",
    "youtube.png",
]

const navLinks = [
    {
        name: "Contact",
        link: "/contact"
    },
    {
        name: "About",
        link: "/about"
    },
    {
        name: "Login",
        link: "/login"
    },
]

const categories = [
    {
        name: "Style",
        link: "/posts?cat=style"
    },
    {
        name: "Fashion",
        link: "/posts?cat=fashion"
    },
    {
        name: "Coding",
        link: "/posts?cat=coding"
    },
    {
        name: "Travel",
        link: "/posts?cat=travel"
    },
]

const socialsLinks = [
    {
        name: "Facebook",
        link: "/"

    },
    {
        name: "Instagram",
        link: "/"

    },
    {
        name: "Tiktok",
        link: "/"

    },
    {
        name: "Youtube",
        link: "/"
    },
]

export default function Footer() {
    return (
        <footer className='w-full flex justify-around max-sm:flex-col gap-20 px-4 pt-4 pb-2 text-sm'>
            <div className='flex justify-center flex-col gap-4'>
                <p className='max-w-[45rem] max-md:text-xs max-sm:text-center'>
                    Lorem ipsum dolor sit amet, consectetur adipisicing elit. Cum, magnam autem iure veniam ipsa nesciunt laboriosam cupiditate fuga, eligendi fugit explicabo suscipit ipsum, rem nisi nostrum repellat aspernatur quaerat ut?
                </p>
                <ul className='flex max-sm:justify-center gap-4'>
                    {socialMediaLinks.map((link, index) => (
                        <Link key={index} href={"/"}>
                            <Image className={`rounded-full hover:scale-105 transition-transform duration-150 ${link == "tiktok.png" && "bg-white"}`} src={`/${link}`} width={25} height={25} alt="link" />
                        </Link>
                    ))}
                </ul>
            </div>
            <div className='flex max-sm:justify-center gap-10'>
                <ul className='flex max-sm:items sm:items-start flex-col gap-2'>
                    <strong>Links</strong>
                    {navLinks.map(link => {
                        return (
                            <Link className='hover:text-gray-400 transition-colors duration-150' key={link.name} href={`${link.link}`}>
                                {link.name}
                            </Link>
                        )
                    })}
                </ul>
                <ul className='flex items-start flex-col gap-2'>
                    <strong>Tags</strong>
                    {categories.map(link => {
                        return (
                            <Link className='hover:text-gray-400 transition-colors duration-150' key={link.name} href={`${link.link}`}>
                                {link.name}
                            </Link>
                        )
                    })}
                </ul>
                <ul className='flex items-start flex-col gap-2'>
                    <strong>Social</strong>
                    {socialsLinks.map(link => {
                        return (
                            <Link className='hover:text-gray-400 transition-colors duration-150' key={link.name} href={`${link.link}`}>
                                {link.name}
                            </Link>
                        )
                    })}
                </ul>
            </div>
        </footer>
    )
}