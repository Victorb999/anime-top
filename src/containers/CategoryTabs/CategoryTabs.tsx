"use client"
import { CalendarDays, Flame, Heart, Radio, Sparkles } from "lucide-react"
import { useState } from "react"
import { AnimeSeasonList } from "../AnimeSeasonList/AnimeSeasonList"
import { AnimeTopList } from "../AnimeTopList/AnimeTopList"

const categories = [
  { id: 1, title: "Season", jp: "今期のアニメ", icon: CalendarDays, component: <AnimeSeasonList /> },
  { id: 2, title: "Popular", jp: "人気ランキング", icon: Flame, component: <AnimeTopList filter="bypopularity" /> },
  { id: 3, title: "Favorites", jp: "お気に入り", icon: Heart, component: <AnimeTopList filter="favorite" /> },
  { id: 4, title: "Upcoming", jp: "近日公開", icon: Sparkles, component: <AnimeTopList filter="upcoming" /> },
  { id: 5, title: "Airing", jp: "放送中", icon: Radio, component: <AnimeTopList filter="airing" /> },
]

export const CategoryTabs = () => {
  const [activeTab, setActiveTab] = useState(1)
  const active = categories.find((c) => c.id === activeTab)!

  return (
    <section className="min-w-0">
      {/* abas estilo pasta, encostadas no painel */}
      <div role="tablist" className="flex overflow-x-auto gap-1 -mb-px relative z-10">
        {categories.map(({ id, title, icon: Icon }) => {
          const selected = id === activeTab
          return (
            <button
              key={id}
              role="tab"
              aria-selected={selected}
              onClick={() => setActiveTab(id)}
              className={`shrink-0 flex items-center gap-1.5 px-3 py-2 border border-line rounded-t-sm
              font-pixel text-[11px] uppercase tracking-wider transition-colors
              focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-pink-500
              ${selected
                ? "bg-panel border-b-panel text-white"
                : "bg-ink text-white/50 hover:text-pink-300"}`}
            >
              <Icon size={13} aria-hidden className={selected ? "text-pink-500" : ""} />
              {title}
            </button>
          )
        })}
      </div>
      <div role="tabpanel" className="panel">
        <div className="flex items-baseline justify-between gap-2 px-3 pt-3">
          <h2 className="font-display text-xl">{active.title}</h2>
          <span lang="ja" className="text-sm text-pink-400/80">{active.jp}</span>
        </div>
        <div className="p-3">{active.component}</div>
      </div>
    </section>
  )
}
