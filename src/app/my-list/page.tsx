"use client"
/* eslint-disable @next/next/no-img-element */
import Link from "next/link"
import { CalendarDays, Heart } from "lucide-react"
import { AnimeList, AnimeListSkeleton } from "@/components/AnimeList/AnimeList"
import { Panel } from "@/components/Panel/Panel"
import { nextAiring } from "@/services/broadcast"
import { Daum } from "@/services/types"
import { useFavorites, useFavoritesReady } from "@/store/favorites"

export default function MyList() {
  const ready = useFavoritesReady()
  const favorites = useFavorites((state) => state.favorites)

  // a semana começando hoje, no fuso de quem está vendo; o episódio de hoje que já passou continua em "Today"
  const days = Array.from({ length: 7 }, (_, i) => {
    const date = new Date()
    date.setDate(date.getDate() + i)
    return date
  })
  const airing = favorites
    .filter((anime) => anime.airing)
    .map((anime) => ({ anime, next: nextAiring(anime.broadcast) }))
    .filter((item): item is { anime: typeof item.anime; next: Date } => item.next !== null)
    .sort((a, b) => a.next.getTime() - b.next.getTime())

  return (
    <main className="max-w-6xl mx-auto px-4 py-6 flex flex-col gap-6">
      <Panel title="Weekly schedule" jp="放送スケジュール" icon={CalendarDays}>
        {!ready ? (
          <div className="h-40 animate-pulse bg-white/5" aria-busy="true" aria-label="Loading" />
        ) : airing.length === 0 ? (
          <p className="text-white/70">
            None of your favorites is airing right now. Airing shows you add appear here, on the day the new episode drops.
          </p>
        ) : (
          <>
            <p className="mb-3 font-pixel text-[10px] uppercase text-white/45">
              Times in your timezone · from the Japanese broadcast (JST)
            </p>
            <ol className="grid gap-2 sm:grid-cols-2 lg:grid-cols-7">
              {days.map((day, i) => {
                const shows = airing.filter((item) => item.next.getDay() === day.getDay())
                return (
                  <li key={i} className={`flex-col border border-line bg-ink lg:min-h-[7rem] ${shows.length || i === 0 ? "flex" : "hidden lg:flex"}`}>
                    <h3
                      className={`px-2 py-1 font-pixel text-[11px] uppercase border-b border-line ${
                        i === 0 ? "bg-pink-600 text-white" : "text-white/70"
                      }`}
                    >
                      {i === 0 ? "Today" : day.toLocaleDateString("en", { weekday: "short" })}
                                          </h3>
                    {shows.length === 0 ? (
                      <span className="m-auto text-white/20" aria-label="Nothing airing">—</span>
                    ) : (
                      <ul className="flex flex-col gap-1 p-1">
                        {shows.map(({ anime, next }) => (
                          <li key={anime.mal_id}>
                            <Link
                              href={`/anime/${anime.mal_id}`}
                              className="flex gap-2 p-1 border border-transparent hover:border-pink-600 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-500"
                            >
                              <img src={anime.images.webp.small_image_url} alt="" className="w-8 h-11 object-cover shrink-0" />
                              <span className="min-w-0">
                                <span className="block font-pixel text-[10px] text-pink-400">
                                  {next.toLocaleTimeString(undefined, { hour: "2-digit", minute: "2-digit" })}
                                </span>
                                <span className="block text-xs leading-snug line-clamp-2">{anime.title}</span>
                              </span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                )
              })}
            </ol>
          </>
        )}
      </Panel>

      <Panel title={`My list${ready ? ` · ${favorites.length}` : ""}`} jp="マイリスト" icon={Heart}>
        {!ready ? (
          <AnimeListSkeleton count={5} />
        ) : favorites.length === 0 ? (
          <p className="text-white/70">
            Your list is empty. Open any anime and hit{" "}
            <span className="font-pixel text-xs text-pink-400">Add to my list</span>.
          </p>
        ) : (
          <AnimeList animeList={favorites as Daum[]} />
        )}
      </Panel>
    </main>
  )
}
