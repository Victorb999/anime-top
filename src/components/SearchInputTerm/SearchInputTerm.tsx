import useStore from "@/store/store"
export const SearchInputTerm = () => {
  const { searchParams } = useStore()

  const setTerm = (word: string) => {
    useStore.getState().setSearchParams({ ...searchParams, q: word })
  }

  return (
    <input
      type="text"
      onChange={(e) => setTerm(e.target.value)}
      className="field"
      defaultValue={searchParams.q}
      placeholder="Search anime by name..."
      aria-label="Anime name"
    />
  )
}
