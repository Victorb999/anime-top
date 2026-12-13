import axios from "axios"
import { Anime, Character, Daum, SearchParams, Genre, Review } from "./types"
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
// Extras da página (reviews, recomendações): se falharem, a página abre sem eles.
const getOptionalList = async <T,>(path: string): Promise<T[]> => {
  try {
    const { status, body } = await fetchJikan(path)
    return status === 200 ? JSON.parse(body).data : []
  } catch (error) {
    console.error((error as Error).message)
    return []
  }
}
export const getAnimeReviews = (id: number) => getOptionalList<Review>(`anime/${id}/reviews`)
export const getAnimeRecommendations = (id: number) =>
  getOptionalList<Daum>(`anime/${id}/recommendations?limit=10`)

export const getCharacterById = async (id: number): Promise<Character | null> => {
  const { status, body } = await fetchJikan(`characters/${id}/full`)
  if (status !== 200) return null
  return JSON.parse(body).data
}
// sem termo de busca mostra os personagens mais populares
export const getCharacters = async (q: string, page: number): Promise<{ data: Character[]; pagination?: { has_next_page: boolean } } | null> =>
  api
    .get(q ? `characters?${new URLSearchParams({ q, page: String(page) })}` : `top/characters?page=${page}`)
    .then((res) => res.data)
    .catch((error) => {
      console.error(error.message)
      return null
    })

export const getAnimeSearch = async (params: SearchParams): Promise<Anime | null> => {
  // @ts-ignore
  const searchParams = new URLSearchParams(params)

  return await api
    .get(`anime?${searchParams}`)
    .then((data) => data.data)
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
