"use client"
import { Heart } from "lucide-react"
import { Favorite, useFavorites, useFavoritesReady } from "@/store/favorites"

export const FavoriteButton = ({ anime }: { anime: Favorite }) => {
  const ready = useFavoritesReady()
  const { favorites, toggle } = useFavorites()
  const active = ready && favorites.some((f) => f.mal_id === anime.mal_id)

  return (
    <button
      type="button"
      aria-pressed={active}
      disabled={!ready}
      onClick={() => toggle(anime)}
      className="flex items-center gap-1.5 px-3 py-1.5 border border-line bg-ink font-pixel text-xs uppercase transition-colors
      hover:border-pink-600 hover:text-pink-300 aria-pressed:bg-pink-600 aria-pressed:border-pink-600 aria-pressed:text-white
      focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-500"
    >
      <Heart size={14} aria-hidden className={active ? "fill-current" : ""} />
      {active ? "In my list" : "Add to my list"}
    </button>
  )
}
