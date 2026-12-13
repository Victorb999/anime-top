"use client"
import { FormEvent, useEffect, useState } from "react"
import { Search, Users } from "lucide-react"
import { Panel } from "@/components/Panel/Panel"
import { Pager } from "@/components/Pager/Pager"
import { CharacterList } from "@/components/CharacterList/CharacterList"
import { AnimeListSkeleton } from "@/components/AnimeList/AnimeList"
import { getCharacters } from "@/services/api"
import { Character } from "@/services/types"

export default function Characters() {
  const [term, setTerm] = useState("")
  const [query, setQuery] = useState({ q: "", page: 1 })
  const [result, setResult] = useState<{ data: Character[]; hasNext: boolean } | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let current = true // ignora a resposta de uma busca antiga que chegue depois
    setLoading(true)
    getCharacters(query.q, query.page).then((res) => {
      if (!current) return
      setResult(res && { data: res.data, hasNext: res.pagination?.has_next_page ?? false })
      setLoading(false)
      window.scrollTo({ top: 0 })
    })
    return () => {
      current = false
    }
  }, [query])

  const submit = (event: FormEvent) => {
    event.preventDefault()
    setQuery({ q: term.trim(), page: 1 })
  }

  return (
    <main className="max-w-6xl mx-auto px-4 py-6">
      <Panel
        title={query.q ? `Characters · “${query.q}” · page ${query.page}` : `Most popular characters · page ${query.page}`}
        jp="キャラクター"
        icon={Users}
      >
        <form onSubmit={submit} role="search" className="flex gap-2 mb-4">
          <input
            className="field"
            type="search"
            value={term}
            onChange={(e) => setTerm(e.target.value)}
            placeholder="Naruto, Frieren, Luffy…"
            aria-label="Character name"
          />
          <button type="submit" className="btn-primary shrink-0">
            <Search size={14} aria-hidden /> Search
          </button>
        </form>

        {loading ? (
          <AnimeListSkeleton count={12} />
        ) : !result ? (
          <p className="text-white/70">Something went wrong. Try again in a moment.</p>
        ) : result.data.length === 0 ? (
          <p className="text-white/70">No character found with that name.</p>
        ) : (
          <div className="flex flex-col gap-4">
            <CharacterList characters={result.data} />
            <Pager page={query.page} hasNext={result.hasNext} onPage={(page) => setQuery({ ...query, page })} />
          </div>
        )}
      </Panel>
    </main>
  )
}
