"use client"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"

export default function Error({ reset }: { reset: () => void }) {
  return (
    <div className="flex flex-col h-[80dvh] items-center justify-center gap-4">
      <h1 className="font-display text-2xl">The anime API didn’t respond</h1>
      <p>It may be down. Try again in a few minutes.</p>
      <div className="flex gap-2">
        <button
          onClick={reset}
          className="btn-primary"
        >
          Try again
        </button>
        <Link className="inline-flex items-center gap-2 px-3 py-2 rounded-sm border border-line font-pixel text-xs uppercase transition-colors hover:border-pink-600" href="/">
          <ArrowLeft size={14} aria-hidden /> Go back
        </Link>
      </div>
    </div>
  )
}
