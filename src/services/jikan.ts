import { unstable_cache } from "next/cache"

const JIKAN_URL = "https://api.jikan.moe/v4/"

const request = async (path: string) => {
  const res = await fetch(JIKAN_URL + path, {
    cache: "no-store",
    signal: AbortSignal.timeout(10000),
  })
  // Falha lança erro e não entra no cache: o Next continua servindo a última resposta boa.
  if (!res.ok && res.status !== 404) throw new Error(`Jikan respondeu ${res.status}`)
  return { status: res.status, body: await res.text() }
}

const cachedRequest = unstable_cache(request, ["jikan"], { revalidate: 3600 })

// Só no servidor. Guarda cada resposta por 1h; "random" nunca é cacheado.
export const fetchJikan = (path: string) =>
  path.startsWith("random/") ? request(path) : cachedRequest(path)
