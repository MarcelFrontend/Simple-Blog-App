"use client"

import { signOut, useSession } from "next-auth/react"
import Image from "next/image"
import Link from "next/link"
import { useState } from "react"

const socialMediaLinks = [
    "facebook.png",
    "instagram.png",
    "tiktok.png",
    "youtube.png",
]

const navLinks = [
    {
        name: "Posts",
        link: "/posts?filter=popular"
    },
    {
        name: "About",
        link: "/"
    },
]

export default function Navbar() {
    const [showNav, setShowNav] = useState(false)

    const { status } = useSession();

    const defaultLinkStyles = 'max-md:py-2 font-semibold tracking-wide cursor-pointer'
    const hoverStyles = "md:hover:text-gray-400 md:transition-colors md:duration-150"
    const menuLinkStyles = "max-md:w-full max-md:text-center max-md:px-2 max-md:rounded-md max-md:bg-gray-700"
    const navShownStyles = "w-[96vw] max-md:h-fit max-md:flex top-14 max-md:flex-col right-0 max-md:bg-black max-md:border-2 max-md:border-gray-700 max-md:rounded-xl max-md:px-7 max-md:py-3 max-md:text-xl max-md:shadow-[inset_0px_0px_10px_2px_rgba(50,50,50,.7)]"

    return (
        <header className='w-full flex justify-center py-6 px-2 bg-black'>
            <div className='relative w-full flex items-center justify-around'>
                <ul className='flex gap-3'>
                    {socialMediaLinks.map((link, index) => (
                        <Link key={index} href={"/"}>
                            <Image className={`rounded-full hover:scale-105 transition-transform duration-150 ${link == "tiktok.png" && "bg-white"}`} src={`/${link}`} width={21} height={21} alt="link" />
                        </Link>
                    ))}
                </ul>
                <Link
                    className='font-black tracking-wider text-xl hover:text-gray-400 active:text-gray-500 transition-colors duration-150'
                    href={"/"}>
                    Blog
                </Link>
                <div className='flex items-center'>
                    <button className='size-7 reltive flex items-center justify-between flex-col md:hidden font-black py-0.5' onClick={() => setShowNav(prev => !prev)}>
                        <div className={`w-full h-1 bg-white rounded-sm ${showNav && "translate-y-3 rotate-45"}`} />
                        <div className={`w-full h-1 bg-white rounded-sm ${showNav && "-translate-y-[8px] -rotate-45"}`} />
                        <div className={`w-full h-1 bg-white rounded-sm ${showNav && "hidden"}`} />
                    </button>
                    <ul className={`max-md:absolute flex items-center gap-4 z-10
                        ${showNav ? navShownStyles
                            : "max-md:hidden"}`}>
                        {navLinks.map(link => {
                            return (
                                <Link onClick={() => setShowNav(false)} className={`${defaultLinkStyles} ${menuLinkStyles}`} key={link.name} href={`${link.link}`}>
                                    {link.name}
                                </Link>
                            )
                        })}
                        {status === "authenticated" ? (
                            <>
                                <Link onClick={() => setShowNav(false)} href={"/write"} className={`${defaultLinkStyles} ${hoverStyles} ${menuLinkStyles}`}>
                                    Write
                                </Link>
                                <button onClick={() => signOut()} className={`${defaultLinkStyles} max-md:w-full bg-red-700 px-4 py-1 rounded-md hover:scale-105 active:scale-95 transition-transform duration-200`}>
                                    Logout
                                </button>
                            </>
                        ) : (
                            <Link onClick={() => setShowNav(false)} href={"/login"} className={`${defaultLinkStyles}  ${menuLinkStyles} bg-blue-700 px-4 py-1 rounded-md hover:scale-105 active:scale-95 transition-transform duration-200 text-gray-100`}>
                                Login
                            </Link>
                        )}
                    </ul>
                </div>
            </div>
        </header>
    )
}