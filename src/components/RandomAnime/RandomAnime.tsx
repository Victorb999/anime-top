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
      className="btn-primary sm:min-w-[150px]"
      aria-label="Random anime"
      onClick={handleClick}
      disabled={loading}
      aria-busy={loading}
    >
      <Dices size={14} aria-hidden className={loading ? "animate-spin" : ""} />
      {/* no celular fica só o dado, senão o menu estoura */}
      <span className="hidden sm:inline">{loading ? "Rolling…" : "Random"}</span>
    </button>
  )
}
