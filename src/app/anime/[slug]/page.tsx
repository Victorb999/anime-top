/* eslint-disable @next/next/no-img-element */
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, BookOpen, ChevronRight, Info, MessageSquare, Star, ThumbsUp, Trophy, Tv } from "lucide-react"
import { getAnimeById, getAnimeRecommendations, getAnimeReviews } from "@/services/api"
import { AnimeList } from "@/components/AnimeList/AnimeList"
import { FavoriteButton } from "@/components/FavoriteButton/FavoriteButton"
import { ReviewList } from "@/components/ReviewList/ReviewList"
import { AnimeTrailer } from "@/components/AnimeTrailer/AnimeTrailer"
import { Panel } from "@/components/Panel/Panel"

interface PageProps {
  params: Promise<{ slug: string }>
}

export default async function Page({ params }: PageProps) {
  const { slug } = await params
  const id = parseInt(slug)
  const [animePage, reviews, recommendations] = await Promise.all([
    getAnimeById(id),
    getAnimeReviews(id),
    getAnimeRecommendations(id),
  ])
  if (!animePage) notFound()
  // reviews com spoiler ficam de fora; quem quiser lê no MyAnimeList
  const topReviews = reviews.filter((review) => !review.isSpoiler).slice(0, 4)

  const englishTitle = animePage.titles.find(
    (title) => title.type === "English"
  )?.title
  const { from, to } = animePage.aired?.prop ?? {}
  const broadcast = [
    animePage.broadcast?.day,
    animePage.broadcast?.time,
    animePage.broadcast?.timezone,
  ]
    .filter(Boolean)
    .join(" ")

  // linhas vazias somem, em vez de mostrar "undefined"
  const details = [
    ["Type", animePage.type],
    ["Episodes", animePage.episodes],
    ["Duration", animePage.duration],
    ["Aired", from?.year && `${from.year}${to?.year ? ` – ${to.year}` : ""}`],
    ["Broadcast", broadcast],
    ["Studio", animePage.studios?.map((s) => s.name).join(", ")],
  ].filter(([, value]) => value)

  const tags = [...(animePage.genres ?? []), ...(animePage.themes ?? [])]

  return (
    <div className="relative">
      {/* capa do trailer borrada no topo, some no fundo */}
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-[360px] bg-cover bg-center opacity-25 [mask-image:linear-gradient(black,transparent)]"
        style={{
          backgroundImage: `url(${animePage.trailer?.images?.maximum_image_url ?? ""})`,
        }}
      />
      <div className="relative max-w-6xl mx-auto px-4 py-6">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1 mb-4 font-pixel text-[10px] uppercase tracking-wider text-white/50">
          <Link href="/" className="hover:text-pink-400">Home</Link>
          <ChevronRight size={12} aria-hidden />
          <span className="text-white/80 truncate">{animePage.title}</span>
        </nav>

        <div className="grid gap-6 md:grid-cols-[240px_minmax(0,1fr)] items-start">
          <div className="flex flex-col gap-4">
            <div className="panel p-1.5">
              <div className="relative scanlines">
                <img
                  src={animePage.images?.webp.large_image_url}
                  alt={animePage.title}
                  className="w-full"
                />
              </div>
            </div>
            {details.length > 0 && (
              <Panel title="Info" jp="情報" icon={Info}>
                <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5 text-sm">
                  {details.map(([label, value]) => (
                    <div key={label as string} className="contents">
                      <dt className="font-pixel text-[10px] uppercase leading-5 text-white/45">{label}</dt>
                      <dd>{value}</dd>
                    </div>
                  ))}
                </dl>
              </Panel>
            )}
          </div>

          <div className="flex flex-col gap-5 min-w-0">
            <div>
              <h1 className="font-display text-3xl sm:text-4xl leading-tight text-balance">
                {animePage.title}
              </h1>
              {englishTitle && englishTitle !== animePage.title && (
                <p className="mt-1 text-lg text-pink-400">{englishTitle}</p>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {animePage.score && (
                <span className="flex items-center gap-1.5 px-3 py-1.5 bg-ink border border-line text-xl font-bold">
                  <Star size={18} aria-hidden className="fill-amber-400 text-amber-400" />
                  {animePage.score}
                </span>
              )}
              {animePage.rank && (
                <span className="flex items-center gap-1.5 px-3 py-1.5 bg-pink-600 text-snow font-pixel text-xs uppercase">
                  <Trophy size={14} aria-hidden /> Rank #{animePage.rank}
                </span>
              )}
              <FavoriteButton
                anime={{
                  mal_id: animePage.mal_id,
                  title: animePage.title,
                  images: animePage.images,
                  score: animePage.score,
                  airing: animePage.airing,
                  broadcast: animePage.broadcast,
                }}
              />
            </div>

            {tags.length > 0 && (
              <ul className="flex flex-wrap gap-1.5" aria-label="Genres">
                {tags.map((tag) => (
                  <li key={tag.name} className="chip">{tag.name}</li>
                ))}
              </ul>
            )}

            {animePage.synopsis && (
              <Panel title="Synopsis" jp="あらすじ" icon={BookOpen}>
                <p className="max-w-prose leading-relaxed text-white/80">
                  {animePage.synopsis}
                </p>
              </Panel>
            )}

            {animePage.trailer?.embed_url && (
              <Panel title="Trailer" jp="予告編" icon={Tv}>
                <AnimeTrailer trailer={animePage.trailer.embed_url} />
              </Panel>
            )}

            {topReviews.length > 0 && (
              <Panel title="Reviews" jp="レビュー" icon={MessageSquare}>
                <ReviewList reviews={topReviews} />
              </Panel>
            )}

            {recommendations.length > 0 && (
              <Panel title="If you liked this" jp="おすすめ" icon={ThumbsUp}>
                <AnimeList animeList={recommendations} />
              </Panel>
            )}

            <Link className="btn-primary self-start" href="/">
              <ArrowLeft size={14} aria-hidden /> Go back
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
