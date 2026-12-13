import { useState, useEffect } from "react"
import { getAnimeGenres } from "@/services/api"
import { Genre } from "@/services/types"
import useStore from "@/store/store"

export const SearchByGenres = () => {
  const { searchParams } = useStore()
  const [animeGenres, setAnimeGenres] = useState<Genre[]>([])
  const [selectedGenres, setSelectedGenres] = useState<number[]>([])
  const [showGenres, setShowGenres] = useState<boolean>(false)

  useEffect(() => {
    const fetchAnimeGenres = async () => {
      const genres = await getAnimeGenres()
      setAnimeGenres(genres ?? [])
    }

    fetchAnimeGenres()
  }, [])

  const handleCheckboxChange = (genreId: number) => {
    if (selectedGenres.includes(genreId)) {
      setSelectedGenres(selectedGenres.filter((id) => id !== genreId))
    } else {
      setSelectedGenres([...selectedGenres, genreId])
    }
  }

  useEffect(() => {
    if (selectedGenres.length > 0) {
      useStore
        .getState()
        .setSearchParams({ ...searchParams, genres: selectedGenres.join(",") })
    } else {
      const searchParamsNew = searchParams
      delete searchParamsNew.genres
      useStore.getState().setSearchParams(searchParamsNew)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedGenres])

  // fechado mostra só os 12 primeiros, pra sidebar não virar um muro de chips
  const visible = showGenres ? animeGenres : animeGenres.slice(0, 12)

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap gap-1.5">
        {visible.map((genre) => (
          <button
            key={genre.mal_id}
            aria-pressed={selectedGenres.includes(genre.mal_id)}
            onClick={() => handleCheckboxChange(genre.mal_id)}
            className="px-2 py-0.5 rounded-sm text-xs border border-line bg-ink text-white/70 transition-colors
            hover:border-pink-600/60 hover:text-white
            aria-pressed:bg-pink-600 aria-pressed:border-pink-600 aria-pressed:text-white
            focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-500"
          >
            {genre.name}
          </button>
        ))}
      </div>
      {animeGenres.length > 12 && (
        <button
          onClick={() => setShowGenres(!showGenres)}
          aria-expanded={showGenres}
          className="self-start font-pixel text-[10px] uppercase tracking-wider text-pink-400 hover:text-pink-300 hover:underline"
        >
          {showGenres ? "− Show less" : `+ All ${animeGenres.length} genres`}
        </button>
      )}
      {selectedGenres.length > 0 && (
        <p className="text-xs text-white/50">
          {selectedGenres.length} selected · results update automatically
        </p>
      )}
    </div>
  )
}
