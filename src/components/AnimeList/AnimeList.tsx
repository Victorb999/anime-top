/* eslint-disable @next/next/no-img-element */
import { Daum } from "@/services/types"
import Link from "next/link"

interface AnimeListProps {
  animeList: Daum[]
}
export const AnimeList = ({ animeList }: AnimeListProps) => {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex flex-wrap gap-4 justify-center">
        {animeList?.map((anime, index) => {
          return (
            <Link
              key={anime.mal_id + index}
              href={`/anime/${anime.mal_id}`}
              className="flex items-center 
              justify-start
              gap-2
              w-[200px]
              rounded-e
              bg-custom-secondary duration-200 hover:brightness-50"
            >
              <img
                src={anime.images.webp.image_url}
                alt={anime.title}
                className="max-w-[80px]"
              />
              <div className="flex flex-col items-start">
                <span title={anime.title} className="cursor-default text-sm">
                  {anime.title.substring(0, 38)}
                  {anime.title.length > 38 ? "..." : ""}
                </span>
                <p className="font-bold">{anime.score} ⭐</p>
              </div>
            </Link>
          )
        })}
      </div>
    </div>
  )
}

// mesmo formato do card acima, pra tela não pular quando os dados chegam
export const AnimeListSkeleton = ({ count = 10 }: { count?: number }) => (
  <div className="flex flex-wrap gap-4 justify-center" aria-busy="true" aria-label="Loading">
    {Array.from({ length: count }, (_, i) => (
      <div key={i} className="flex items-center gap-2 w-[200px] rounded-e bg-custom-secondary animate-pulse">
        <div className="w-[80px] h-[113px] bg-white/10" />
        <div className="flex flex-col gap-2 flex-1 pr-2">
          <div className="h-3 rounded bg-white/10" />
          <div className="h-3 w-2/3 rounded bg-white/10" />
          <div className="h-4 w-1/3 rounded bg-white/10 mt-1" />
        </div>
      </div>
    ))}
  </div>
)
