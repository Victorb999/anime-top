import axios from "axios"
import { Anime, Daum, SearchParams, Genre } from "./types"
import { fetchJikan } from "./jikan"

export const api = axios.create({
  baseURL: `/api/jikan/`, // rota do Next com cache (src/app/api/jikan)
  timeout: 15000, // maior que os 10s da rota, pra ela ter tempo de responder com o cache
})

export const getSeasonNow = async (): Promise<Anime> => {
  return await api
    .get("seasons/now?filter=tv&limit=10")
    .then((data) => {
      return data.data
    })
    .catch((error) => {
      console.error(error.message)
      return null
    })
}
export const getAnimeById = async (id: number): Promise<Daum | null> => {
  const { status, body } = await fetchJikan(`anime/${id}`)
  // 4xx = anime não existe ou id inválido; falhas da API (timeout, 5xx) vão pro error.tsx
  if (status !== 200) return null
  return JSON.parse(body).data
}
export const getAnimeSearch = async (params: SearchParams): Promise<Daum[]> => {
  // @ts-ignore
  const searchParams = new URLSearchParams(params)

  return await api
    .get(`anime?${searchParams}`)
    .then((data) => {
      return data.data.data
    })
    .catch((error) => {
      console.error(error.message)
      return null
    })
}

export const getAnimeGenres = async (): Promise<Genre[]> => {
  return await api
    .get(`genres/anime?filter=genres`)
    .then((data) => {
      return data.data.data
    })
    .catch((error) => {
      console.error(error.message)
      return null
    })
}

export const getAnimeRandom = async (): Promise<Daum> => {
  return await api
    .get(`random/anime`)
    .then((data) => {
      return data.data.data
    })
    .catch((error) => {
      console.error(error.message)
      return null
    })
}

export const getAnimeTop = async (filter: string): Promise<Anime> => {
  return await api
    .get(`top/anime?limit=10&type=tv&filter=${filter}`)
    .then((data) => {
      return data.data
    })
    .catch((error) => {
      console.error(error.message)
      return null
    })
}
