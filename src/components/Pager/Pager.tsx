import { ChevronLeft, ChevronRight } from "lucide-react"

const pageButton =
  "flex items-center gap-1 px-3 py-1.5 border border-line bg-ink font-pixel text-[11px] uppercase transition-colors hover:border-pink-600 hover:text-pink-300 disabled:opacity-30 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-500"

interface PagerProps {
  page: number
  hasNext: boolean
  onPage: (page: number) => void
}

// a API não diz o total de páginas, só se existe a próxima
export const Pager = ({ page, hasNext, onPage }: PagerProps) =>
  page > 1 || hasNext ? (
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
  ) : null
