"use client"
import Link from "next/link";

export default function Pagination({
  page,
  hasNext,
  hasPrev,
  cat,
}: { page: number; hasNext: boolean; hasPrev: boolean; cat?: string }) {
  const linkStyles = "px-5 py-2 rounded-sm bg-red-600"
  const interactiveStyles = "hover:scale-105 active:scale-95 transition-transform duration-150"

  const createLink = (p: number) => {
    const params = new URLSearchParams()
    params.set("page", p.toString())
    if (cat) params.set("cat", cat)
    return `?${params.toString()}`
  }

  return (
    <div className="w-full flex justify-around mt-16">
      {hasPrev ? (
        <Link href={createLink(page - 1)} className={`${linkStyles} ${interactiveStyles}`}>
          Prev
        </Link>
      ) : (
        <button disabled className={`${linkStyles} disabled:cursor-not-allowed disabled:opacity-50`}>
          Prev
        </button>
      )}

      {hasNext ? (
        <Link href={createLink(page + 1)} className={`${linkStyles} ${interactiveStyles}`}>
          Next
        </Link>
      ) : (
        <button disabled className={`${linkStyles} disabled:cursor-not-allowed disabled:opacity-50`}>
          Next
        </button>
      )}
    </div>
  )
}
