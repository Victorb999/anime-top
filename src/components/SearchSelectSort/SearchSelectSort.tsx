import useStore from "@/store/store"
export const SearchSelectSort = () => {
  const { searchParams } = useStore()

  const setType = (param: "none" | "desc" | "asc") => {
    if (param !== "none") {
      useStore.getState().setSearchParams({ ...searchParams, sort: param })
    } else {
      const searchParamsNew = searchParams
      delete searchParamsNew.sort
      useStore.getState().setSearchParams(searchParamsNew)
    }
  }

  const options = ["desc", "asc"]

  return (
    <select
      aria-label="Sort"
      onChange={(e) => setType(e.target.value as "none" | "desc" | "asc")}
      className="field"
      defaultValue={searchParams.sort ?? "none"}
    >
      <option value="none">Sort by</option>
      {options.map((option) => (
        <option key={option} value={option}>
          {option}
        </option>
      ))}
    </select>
  )
}
