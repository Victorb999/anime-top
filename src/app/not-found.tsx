import Link from "next/link"
import { ArrowLeft } from "lucide-react"

export default function NotFound() {
  return (
    <div className="flex flex-col h-[80dvh] items-center justify-center gap-4">
      <h1 className="font-display text-7xl text-pink-600">404</h1>
      <p lang="ja" className="text-pink-400/80">見つかりません</p>
      <p>Anime not found.</p>
      <Link
        className="btn-primary"
        href="/"
      >
        <ArrowLeft size={14} aria-hidden /> Go back
      </Link>
    </div>
  )
}
