import { getAnimeTop } from "@/services/api"
import { AnimeList, AnimeListSkeleton } from "@/components/AnimeList/AnimeList"
import { useEffect, useState } from "react"
import { Anime } from "@/services/types"

export const AnimeTopList = ({ filter }: { filter: string }) => {
  const [animeTopList, setAnimeTopList] = useState<Anime | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true)
      const data = await getAnimeTop(filter)
      setAnimeTopList(data)
      setLoading(false)
    }
    fetchData()
  }, [filter])

  if (loading) {
    return <AnimeListSkeleton />
  }

  if (!animeTopList) {
    return <p className="text-white/60">No data available.</p>
  }

  return (
    <div>
      <AnimeList animeList={animeTopList?.data} ranked />
    </div>
  )
}
