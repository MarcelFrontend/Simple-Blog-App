import MainText from "@/components/MainText";
import Comments from "@/components/posts/Comments";
import Image from "next/image";
import { JSX } from "react";
import { storage } from "@/utils/appwrite"
import { Post, User } from "@prisma/client";

type InlineStyleRange = {
    offset: number
    length: number
    style: string
}

type ParagraphT = {
    key: string
    text: string
    type: string
    depth: number
    inlineStyleRanges: InlineStyleRange[]
    entityRanges: object[]
    data: object
}

async function getPost(slug: string) {
    const resp = await fetch(`http://localhost:3000/api/posts/${slug}`, {
        cache: "no-store"
    })

    if (!resp.ok) {
        throw new Error("Failed while fetching post")
    }

    return resp.json()
}

function applyParagraphStyles(styles: string[]) {
    const classes: string[] = []

    styles.forEach((s) => {
        const style = s.toLowerCase()

        if (style === "bold") classes.push("font-bold")
        if (style === "italic") classes.push("italic")
        if (style === "underline") classes.push("underline")
        if (style === "strikethrough") classes.push("line-through")
        if (style === "superscript") classes.push("align-super text-xs")
        if (style === "subscript") classes.push("align-sub text-xs")

        if (style.startsWith("color-")) {
            const color = style.slice(6)
            classes.push(`text-[${color}]`)
        }

        if (style.startsWith("fontsize-")) {
            const size = style.slice(9)
            classes.push(`text-[${size}px]`)
        }

        if (style.startsWith("fontfamily-")) {
            const family = style.slice(11)
            classes.push(`font-[${family}]`)
        }
    })

    return classes.join(" ")
}

function renderParagraph(paragraph: ParagraphT) {
    const { text, inlineStyleRanges, key } = paragraph
    if (!inlineStyleRanges.length) return <p key={key}>{text}</p>

    const chars = Array.from(text)
    const fullWord: JSX.Element[] = []

    let currentWord = ""
    let currentStyles: string[] = []

    function flush() {
        if (!currentWord) return
        const className = applyParagraphStyles(currentStyles)
        fullWord.push(
            <span key={fullWord.length} className={className}>
                {currentWord}
            </span>
        )
        currentWord = ""
    }

    chars.forEach((char, index) => {
        const activeStyles = inlineStyleRanges
            .filter(style => index >= style.offset && index < style.offset + style.length).map(style => style.style)

        const sameStyles =
            currentStyles.length === activeStyles.length &&
            currentStyles.every(s => activeStyles.includes(s))

        if (!sameStyles || char === " " || char === "\n") {
            flush()
            currentStyles = activeStyles
        }

        currentWord += char
    })

    flush()

    return <p key={key}>{fullWord}</p>
}

export default async function Post({ params }) {
    const { slug } = await params
    const data: Post & { user: User } = await getPost(slug)
    const paragraphs: ParagraphT[] = JSON.parse(data.desc)

    const url = storage.getFileView(
        process.env.NEXT_PUBLIC_APPWRITE_BUCKET!,
        data.img!
    ).toString()

    return (
        <div className="w-full flex flex-col gap-14 md:gap-28 max-lg:px-[4%] py-7">
            <div className='h-full flex items-center justify-between max-md:flex-col-reverse max-md:gap-10'>
                <div className='lg:w-1/2 h-full flex justify-around flex-col max-md:gap-4'>
                    <MainText
                        text={data.title}
                        extraStyles="text-3xl lg:text-4xl 2xl:text-5xl"
                    />
                    <div className='flex items-center gap-2'>
                        <Image
                            className="max-md:size-10 rounded-full object-cover"
                            style={{ clipPath: "circle()" }}
                            src={data.user.image!}
                            alt="Post title"
                            width={45}
                            height={45}
                        />
                        <div className='flex flex-col'>
                            <span className="font-bold tracking-wide">{data.user.name}</span>
                            <span className="text-sm">
                                {/* {new Date(data.createdAt).toLocaleDateString()} */}
                                {String(data.createdAt).slice(0, 10).replaceAll("-", ".")}
                            </span>
                        </div>
                    </div>
                </div>
                <Image
                    className="w-[500px] xl:w-[600px] rounded-lg"
                    src={url}
                    width={700}
                    height={700}
                    alt="Post image"
                />
            </div>
            <section className="w-full flex gap-20">
                <div className="w-full lg:w-3/5 xl:w-3/4 flex flex-col gap-14">
                    <div className="flex flex-col gap-3">
                        {paragraphs.map((p) => renderParagraph(p))}
                    </div>

                    <div className="flex flex-col gap-3">
                        <MainText text="Comments" />
                        <Comments postSlug={data.slug} />
                    </div>
                </div>
            </section>
        </div>
    )
}
