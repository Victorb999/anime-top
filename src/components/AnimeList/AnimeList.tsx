/* eslint-disable @next/next/no-img-element */
import { Daum } from "@/services/types"
import { Star } from "lucide-react"
import Link from "next/link"

interface AnimeListProps {
  animeList: Daum[]
  ranked?: boolean
}

const grid = "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-3"

export const AnimeList = ({ animeList, ranked = false }: AnimeListProps) => {
  return (
    <div className={grid}>
      {animeList?.map((anime, index) => (
        <Link
          key={`${anime.mal_id}-${index}`}
          href={`/anime/${anime.mal_id}`}
          style={{ "--i": index } as React.CSSProperties}
          className="fade-in group flex flex-col bg-ink border border-line transition-[border-color,transform] duration-150 ease-out
          hover:border-pink-600 hover:-translate-y-0.5 active:translate-y-0
          focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-500"
        >
          <div className="relative aspect-[2/3] overflow-hidden scanlines">
            <img
              src={anime.images.webp.large_image_url ?? anime.images.webp.image_url}
              alt=""
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.04]"
            />
            {ranked && (
              <span className="absolute top-0 left-0 px-1.5 py-0.5 bg-pink-600 text-snow font-pixel text-xs">
                #{String(index + 1).padStart(2, "0")}
              </span>
            )}
            {anime.score && (
              <span className="absolute bottom-1.5 right-1.5 flex items-center gap-1 px-1.5 py-0.5 rounded-sm bg-ink/85 backdrop-blur text-xs font-bold">
                <Star size={11} aria-hidden className="fill-amber-400 text-amber-400" />
                {anime.score}
              </span>
            )}
          </div>
          <div className="px-2 py-2 min-h-[3.25rem]">
            <span title={anime.title} className="text-sm leading-snug line-clamp-2 group-hover:text-pink-200 transition-colors">
              {anime.title}
            </span>
          </div>
        </Link>
      ))}
    </div>
  )
}

// mesmo formato do card acima, pra tela não pular quando os dados chegam
export const AnimeListSkeleton = ({ count = 10 }: { count?: number }) => (
  <div className={`${grid} animate-pulse`} aria-busy="true" aria-label="Loading">
    {Array.from({ length: count }, (_, i) => (
      <div key={i} className="border border-line bg-ink">
        <div className="aspect-[2/3] bg-white/5" />
        <div className="p-2 flex flex-col gap-1.5 min-h-[3.25rem]">
          <div className="h-3 rounded-sm bg-white/10" />
          <div className="h-3 w-2/3 rounded-sm bg-white/10" />
        </div>
      </div>
    ))}
  </div>
)
