"use client"
/* eslint-disable @next/next/no-img-element */
import { useState } from "react"
import { ExternalLink, Star } from "lucide-react"
import { Review } from "@/services/types"

const ReviewItem = ({ review }: { review: Review }) => {
  const [open, setOpen] = useState(false)
  const long = review.reviewText.length > 600

  return (
    <li className="border border-line bg-ink p-3">
      <div className="flex items-center gap-3 mb-2">
        {review.imageUrl && (
          <img src={review.imageUrl} alt="" loading="lazy" className="w-9 h-9 object-cover border border-line" />
        )}
        <div className="min-w-0 flex-1">
          <p className="font-bold text-sm truncate">{review.username}</p>
          <p className="font-pixel text-[10px] uppercase text-white/45">
            {review.date}
            {review.tag && <span className={review.tag === "Not Recommended" ? " text-rose-400" : " text-pink-400"}> · {review.tag}</span>}
          </p>
        </div>
        <span className="flex items-center gap-1 px-2 py-1 border border-line font-bold text-sm">
          <Star size={12} aria-hidden className="fill-amber-400 text-amber-400" />
          {review.score}
        </span>
      </div>
      <p className={`whitespace-pre-line text-sm leading-relaxed text-white/80 ${open ? "" : "line-clamp-6"}`}>
        {review.reviewText}
      </p>
      <div className="mt-2 flex items-center gap-4 font-pixel text-[10px] uppercase">
        {long && (
          <button
            type="button"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
            className="text-pink-400 hover:text-pink-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-500"
          >
            {open ? "− Show less" : "+ Read more"}
          </button>
        )}
        <a href={review.url} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-white/45 hover:text-white">
          On MyAnimeList <ExternalLink size={10} aria-hidden />
        </a>
      </div>
    </li>
  )
}

export const ReviewList = ({ reviews }: { reviews: Review[] }) => (
  <ul className="flex flex-col gap-3">
    {reviews.map((review) => (
      <ReviewItem key={review.reviewId} review={review} />
    ))}
  </ul>
)
