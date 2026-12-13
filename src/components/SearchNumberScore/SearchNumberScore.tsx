import useStore from "@/store/store"
export const SearchNumberScore = () => {
  const { searchParams } = useStore()

  const setMinScore = (number: number) => {
    useStore.getState().setSearchParams({ ...searchParams, min_score: number })
  }
  const setMaxScore = (number: number) => {
    useStore.getState().setSearchParams({ ...searchParams, max_score: number })
  }

  return (
    <div className="grid grid-cols-2 gap-2">
      <input
        type="number"
        onChange={(e) => setMinScore(parseInt(e.target.value))}
        className="field"
        defaultValue={searchParams.min_score}
        placeholder="Min score"
        aria-label="Min score"
        min="0"
        max="10"
        step="0.2"
      />
      <input
        type="number"
        onChange={(e) => setMaxScore(parseInt(e.target.value))}
        className="field"
        defaultValue={searchParams.max_score}
        placeholder="Max score"
        aria-label="Max score"
        min="0"
        max="10"
        step="0.2"
      />
    </div>
  )
}
