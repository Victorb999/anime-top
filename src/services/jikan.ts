import { unstable_cache } from "next/cache"
import { EDGE_URL, toEdgePath, toJikanBody } from "./edge"

const request = async (path: string) => {
  const { edgePath, after } = toEdgePath(path)
  const res = await fetch(EDGE_URL + edgePath, {
    cache: "no-store",
    signal: AbortSignal.timeout(10000),
  })
  // 5xx/timeout lança erro e não entra no cache: o Next continua servindo a última resposta boa.
  // 4xx (anime inexistente, parâmetro inválido) é resposta definitiva e passa direto.
  if (res.status >= 500) throw new Error(`Jikan-Edge respondeu ${res.status}`)
  if (!res.ok) return { status: res.status, body: await res.text() }
  return { status: res.status, body: JSON.stringify(toJikanBody(await res.json(), after)) }
}

const cachedRequest = unstable_cache(request, ["jikan-edge-v2"], { revalidate: 3600 })

// Só no servidor. Guarda cada resposta por 1h; "random" nunca é cacheado.
export const fetchJikan = (path: string) =>
  path.startsWith("random/") ? request(path) : cachedRequest(path)
