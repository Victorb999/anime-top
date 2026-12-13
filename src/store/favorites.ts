import { useEffect, useState } from "react"
import { create } from "zustand"
import { persist } from "zustand/middleware"
import { Daum } from "@/services/types"

export type Favorite = Pick<Daum, "mal_id" | "title" | "images" | "score" | "airing" | "broadcast">

type FavoritesStore = {
  favorites: Favorite[]
  toggle: (anime: Favorite) => void
}

// shortcut: guarda uma cópia do anime no navegador (status/horário não atualizam sozinhos); salvar só o id e buscar de novo se ficar desatualizado
export const useFavorites = create<FavoritesStore>()(
  persist(
    (set) => ({
      favorites: [],
      toggle: (anime) =>
        set(({ favorites }) => ({
          favorites: favorites.some((f) => f.mal_id === anime.mal_id)
            ? favorites.filter((f) => f.mal_id !== anime.mal_id)
            : [anime, ...favorites],
        })),
    }),
    // o servidor não vê o localStorage: só carrega depois de montar, pra não dar erro de hidratação
    { name: "anime-top-favorites", skipHydration: true }
  )
)

export const useFavoritesReady = () => {
  const [ready, setReady] = useState(false)
  useEffect(() => {
    useFavorites.persist.rehydrate()
    setReady(true)
  }, [])
  return ready
}
