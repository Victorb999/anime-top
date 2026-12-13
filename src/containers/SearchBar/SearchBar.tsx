"use client"
import { getAnimeSearch } from "@/services/api"
import useStore from "@/store/store"
import { Search, SlidersHorizontal, Tags } from "lucide-react"
import { useEffect, useRef, useState } from "react"
import { Panel } from "../../components/Panel/Panel"
import { SearchInputTerm } from "../../components/SearchInputTerm/SearchInputTerm"
import { SearchResult } from "../../components/SearchResult/SearchResult"
import { SearchSelectType } from "../../components/SearchSelectType/SearchSelectType"
import { SearchNumberScore } from "../../components/SearchNumberScore/SearchNumberScore"
import { SearchSelectRating } from "../../components/SearchSelectRating/SearchSelectRating"
import { SearchSelectOrder } from "../../components/SearchSelectOrder/SearchSelectOrder"
import { SearchSelectSort } from "../../components/SearchSelectSort/SearchSelectSort"
import { SearchByGenres } from "../../components/SearchByGenres/SearchByGenres"

export const SearchBar = () => {
  const { searchParams, loading } = useStore()
  const [searchAction, setSearchAction] = useState<boolean>(false)
  const [page, setPage] = useState({ current: 1, hasNext: false })

  const resultsRef = useRef<HTMLDivElement>(null)

  // resultados fora da tela (abaixo da lista ou no mobile): rola até eles depois que renderizam
  const scrollToResults = () => {
    const top = resultsRef.current?.getBoundingClientRect().top ?? 0
    if (top < 0 || top > window.innerHeight / 2) {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      resultsRef.current?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" })
    }
  }

  // filtro novo sempre volta pra página 1
  const searchAnime = async (pageNumber = 1) => {
    setSearchAction(true)
    useStore.getState().setLoading(true)
    const result = await getAnimeSearch({ ...useStore.getState().searchParams, page: pageNumber })
    useStore.getState().setError(!result)
    useStore.getState().setLoading(false)
    useStore.getState().setAnimeList(result?.data ?? [])
    setPage({ current: pageNumber, hasNext: result?.pagination?.has_next_page ?? false })
    requestAnimationFrame(scrollToResults)
  }

  // gênero aplica sozinho; espera 500ms pra dar tempo de marcar vários
  const genres = searchParams.genres
  const prevGenres = useRef(genres)
  useEffect(() => {
    if (prevGenres.current === genres) return
    prevGenres.current = genres
    const timer = setTimeout(() => searchAnime(), 500)
    return () => clearTimeout(timer)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [genres])

  return (
    <>
      <aside className="flex flex-col gap-6 lg:col-start-2 lg:row-start-1 lg:row-span-2 lg:sticky lg:top-14 lg:max-h-[calc(100dvh-4.5rem)] lg:overflow-y-auto">
        <Panel id="search" title="Search" jp="検索" icon={SlidersHorizontal}>
          <form
            className="flex flex-col gap-2"
            onSubmit={(e) => {
              e.preventDefault()
              searchAnime()
            }}
          >
            <SearchInputTerm />
            <SearchNumberScore />
            <SearchSelectType />
            <SearchSelectRating />
            <div className="grid grid-cols-2 gap-2">
              <SearchSelectOrder />
              <SearchSelectSort />
            </div>
            <button type="submit" disabled={loading} className="btn-primary mt-1">
              <Search size={14} aria-hidden /> Search
            </button>
          </form>
        </Panel>
        <Panel title="Genres" jp="ジャンル" icon={Tags}>
          <SearchByGenres />
        </Panel>
      </aside>
      <div ref={resultsRef} className="min-w-0 lg:col-start-1 scroll-mt-14">
        <SearchResult searchAction={searchAction} page={page.current} hasNext={page.hasNext} onPage={searchAnime} />
      </div>
    </>
  )
}
