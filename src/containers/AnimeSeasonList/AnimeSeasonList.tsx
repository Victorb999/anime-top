import { getSeasonNow } from "@/services/api"
import { AnimeList, AnimeListSkeleton } from "@/components/AnimeList/AnimeList"
import { Anime } from "@/services/types"
import { useState, useEffect } from "react"

export const AnimeSeasonList = () => {
  const [animeSeasonList, setAnimeSeasonList] = useState<Anime | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      const data = await getSeasonNow()
      setAnimeSeasonList(data)
      setLoading(false)
    }
    fetchData()
  }, [])

  if (loading) {
    return <AnimeListSkeleton />
  }

  if (!animeSeasonList) {
    return <p className="text-white/60">No data available.</p>
  }
  return (
    <div>
      <AnimeList animeList={animeSeasonList?.data} />
    </div>
  )
}
