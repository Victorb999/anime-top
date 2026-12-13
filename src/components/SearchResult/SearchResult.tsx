/* eslint-disable @next/next/no-img-element */
import { AnimeList, AnimeListSkeleton } from "../AnimeList/AnimeList"
import { Panel } from "../Panel/Panel"
import useStore from "@/store/store"
import { ChevronLeft, ChevronRight, ListFilter } from "lucide-react"

interface SearchResultProps {
  searchAction: boolean
  page: number
  hasNext: boolean
  onPage: (page: number) => void
}

const pageButton =
  "flex items-center gap-1 px-3 py-1.5 border border-line bg-ink font-pixel text-[11px] uppercase transition-colors hover:border-pink-600 hover:text-pink-300 disabled:opacity-30 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-500"

export const SearchResult = ({ searchAction, page, hasNext, onPage }: SearchResultProps) => {
  const { loading, error, animeList } = useStore()

  const body = (() => {
    if (!searchAction && animeList.length === 0)
      return (
        <div className="flex items-center gap-4 py-2">
          <img src="./yuji.png" alt="" className="w-[110px] h-[110px] shrink-0" />
          <p className="text-white/70">
            Pick some filters in the sidebar and hit{" "}
            <span className="font-pixel text-xs text-pink-400">Search</span>.
          </p>
        </div>
      )
    if (loading) return <AnimeListSkeleton />
    if (error)
      return <p className="text-white/70">Something went wrong. Try again in a moment.</p>
    if (animeList.length === 0)
      return <p className="text-white/70">No anime matches these filters. Try loosening them.</p>
    return (
      <div className="flex flex-col gap-4">
        <AnimeList animeList={animeList} />
        {(page > 1 || hasNext) && (
          <nav aria-label="Pagination" className="flex items-center justify-center gap-2">
            <button className={pageButton} disabled={page === 1} onClick={() => onPage(page - 1)}>
              <ChevronLeft size={14} aria-hidden /> Prev
            </button>
            <span className="px-3 font-pixel text-xs text-white/60" aria-current="page">
              Page {page}
            </span>
            <button className={pageButton} disabled={!hasNext} onClick={() => onPage(page + 1)}>
              Next <ChevronRight size={14} aria-hidden />
            </button>
          </nav>
        )}
      </div>
    )
  })()

  return (
    <Panel title={searchAction && !loading ? `Results · page ${page}` : "Results"} jp="検索結果" icon={ListFilter}>
      {body}
    </Panel>
  )
}
