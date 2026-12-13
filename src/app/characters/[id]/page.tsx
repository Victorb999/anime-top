/* eslint-disable @next/next/no-img-element */
import Link from "next/link"
import { notFound } from "next/navigation"
import { BookOpen, ChevronRight, Heart, Mic, Tv } from "lucide-react"
import { getCharacterById } from "@/services/api"
import { AnimeList } from "@/components/AnimeList/AnimeList"
import { Panel } from "@/components/Panel/Panel"
import { Daum } from "@/services/types"

export default async function CharacterPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const character = await getCharacterById(parseInt(id))
  if (!character) notFound()

  // a lista de animes vem crua do Jikan-Edge; só o necessário pro card
  const anime = (character.anime ?? []).map((a) => {
    const image = { image_url: a.imageUrl, large_image_url: a.imageUrl }
    return { mal_id: a.malId, title: a.title, images: { jpg: image, webp: image } }
  }) as unknown as Daum[]
  const voices = character.voices ?? []

  return (
    <main className="max-w-6xl mx-auto px-4 py-6">
      <nav aria-label="Breadcrumb" className="flex items-center gap-1 mb-4 font-pixel text-[10px] uppercase tracking-wider text-white/50">
        <Link href="/characters" className="hover:text-pink-400">Characters</Link>
        <ChevronRight size={12} aria-hidden />
        <span className="text-white/80 truncate">{character.name}</span>
      </nav>

      <div className="grid gap-6 md:grid-cols-[240px_minmax(0,1fr)] items-start">
        <div className="flex flex-col gap-4">
          <div className="panel p-1.5">
            <div className="scanlines">
              <img src={character.imageUrl} alt={character.name} className="w-full" />
            </div>
          </div>
          {voices.length > 0 && (
            <Panel title="Voices" jp="声優" icon={Mic}>
              <ul className="flex flex-col gap-2">
                {voices.map((voice) => (
                  <li key={voice.malId + voice.language} className="flex items-center gap-2 text-sm">
                    <img src={voice.imageUrl} alt="" loading="lazy" className="w-8 h-10 object-cover border border-line" />
                    <span className="min-w-0">
                      <span className="block truncate">{voice.name}</span>
                      <span className="block font-pixel text-[10px] uppercase text-white/45">{voice.language}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </Panel>
          )}
        </div>

        <div className="flex flex-col gap-5 min-w-0">
          <div>
            <h1 className="font-display text-3xl sm:text-4xl leading-tight">{character.name}</h1>
            {character.nameKanji && (
              <p lang="ja" className="mt-1 text-lg text-pink-400">{character.nameKanji}</p>
            )}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {character.favorites != null && (
              <span className="flex items-center gap-1.5 px-3 py-1.5 bg-pink-600 text-snow font-pixel text-xs uppercase">
                <Heart size={14} aria-hidden className="fill-current" /> {character.favorites.toLocaleString("en")} favorites
              </span>
            )}
            {character.nicknames?.map((nick) => (
              <span key={nick} className="chip">{nick}</span>
            ))}
          </div>

          {character.about && (
            <Panel title="About" jp="プロフィール" icon={BookOpen}>
              <p className="max-w-prose whitespace-pre-line leading-relaxed text-white/80">{character.about}</p>
            </Panel>
          )}

          {anime.length > 0 && (
            <Panel title={`Anime · ${anime.length}`} jp="出演作品" icon={Tv}>
              <AnimeList animeList={anime} />
            </Panel>
          )}
        </div>
      </div>
    </main>
  )
}
