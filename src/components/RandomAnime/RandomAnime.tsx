"use client"
import { getAnimeRandom } from "@/services/api"
import { Dices } from "lucide-react"
import { useRouter } from "next/navigation"
import { useState } from "react"

export const RandomAnime = () => {
  const router = useRouter()
  const [loading, setLoading] = useState(false)

  const handleClick = async () => {
    setLoading(true)
    const anime = await getAnimeRandom()
    if (anime) router.push(`/anime/${anime.mal_id}`)
    setLoading(false)
  }

  return (
    <button
      className="btn-primary min-w-[150px]"
      onClick={handleClick}
      disabled={loading}
      aria-busy={loading}
    >
      <Dices size={14} aria-hidden className={loading ? "animate-spin" : ""} />
      {loading ? "Rolling…" : "Random"}
    </button>
  )
}
