/* eslint-disable @next/next/no-img-element */
import { AnimeList, AnimeListSkeleton } from "../AnimeList/AnimeList"
import { Panel } from "../Panel/Panel"
import useStore from "@/store/store"
import { ListFilter } from "lucide-react"
import { Pager } from "../Pager/Pager"

interface SearchResultProps {
  searchAction: boolean
  page: number
  hasNext: boolean
  onPage: (page: number) => void
}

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
        <Pager page={page} hasNext={hasNext} onPage={onPage} />
      </div>
    )
  })()

  return (
    <Panel title={searchAction && !loading ? `Results · page ${page}` : "Results"} jp="検索結果" icon={ListFilter}>
      {body}
    </Panel>
  )
}
