
export default function MainText({ text, extraStyles }: { text: string, extraStyles?: string }) {
    return (
        <span className={`font-black tracking-wide text-2xl ${extraStyles ? extraStyles : ""}`}>
            {text}
        </span>
    )
}