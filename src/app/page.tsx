import { CategoryTabs } from "@/containers/CategoryTabs/CategoryTabs"
import { SearchBar } from "@/containers/SearchBar/SearchBar"

// grid de portal: listas e resultados à esquerda, filtros na sidebar (SearchBar posiciona as duas partes)
export default function Home() {
  return (
    <main className="max-w-6xl mx-auto px-4 py-6 grid gap-6 items-start lg:grid-cols-[minmax(0,1fr)_300px] lg:grid-rows-[auto_1fr]">
      <CategoryTabs />
      <SearchBar />
    </main>
  )
}
