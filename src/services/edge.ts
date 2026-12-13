// A API pública da Jikan foi desligada em 01/10/2026. O Jikan-Edge tem os mesmos dados,
// mas com rotas e campos diferentes: aqui o app continua pedindo no formato da Jikan
// e a resposta é convertida de volta, então o resto do app não muda.
export const EDGE_URL = "https://jikan.lucashdo.com/v1/"

type EdgeItem = Record<string, any>

const year = (date?: string) => (date ? Number(date.slice(0, 4)) : null)

// Só os campos que o app usa; o resto vem como o Jikan-Edge manda.
export const toJikan = (a: EdgeItem) => {
  const image = {
    image_url: a.images?.medium ?? a.imageUrl,
    small_image_url: a.images?.small ?? a.imageUrl,
    large_image_url: a.images?.large ?? a.imageUrl,
  }
  return {
    ...a,
    mal_id: a.malId,
    images: { jpg: image, webp: image },
    titles: [
      { type: "Default", title: a.title },
      ...(a.titleEnglish ? [{ type: "English", title: a.titleEnglish }] : []),
    ],
    title_english: a.titleEnglish,
    title_japanese: a.titleJapanese,
    scored_by: a.scoredBy,
    trailer: a.trailer && {
      youtube_id: a.trailer.youtubeId,
      url: a.trailer.url,
      embed_url: a.trailer.embedUrl,
      images: a.trailer.youtubeId && {
        maximum_image_url: `https://img.youtube.com/vi/${a.trailer.youtubeId}/maxresdefault.jpg`,
      },
    },
    aired: a.aired && {
      ...a.aired,
      prop: { from: { year: year(a.aired.from) }, to: { year: year(a.aired.to) } },
    },
  }
}

// Tira os parâmetros que o Jikan-Edge recusa; eles são aplicados depois, em toJikanBody.
export const toEdgePath = (path: string) => {
  const [route, query = ""] = path.split("?")
  const params = new URLSearchParams(query)
  for (const [key, value] of Array.from(params)) if (!value) params.delete(key)

  const after = {
    limit: Number(params.get("limit")) || undefined,
    maxScore: Number(params.get("max_score")) || undefined,
    onlyTv:
      (route === "seasons/now" && params.get("filter") === "tv") ||
      (route === "top/anime" && params.get("type") === "tv"),
  }
  params.delete("limit")
  params.delete("max_score")
  if (route === "seasons/now" || route === "genres/anime") params.delete("filter")
  if (route === "top/anime") params.delete("type")
  if (route === "anime") {
    if (!params.has("order_by")) params.delete("sort")
    // busca sem nenhum filtro: o Jikan-Edge exige algum, então mostra os mais populares
    if (Array.from(params.keys()).every((key) => key === "page")) params.set("order_by", "members")
  }

  const edgeQuery = params.toString()
  return { edgePath: route + (edgeQuery ? `?${edgeQuery}` : ""), after }
}

export const toJikanBody = (
  json: {
    data: EdgeItem | EdgeItem[]
    meta?: { pagination?: { page: number; hasNextPage: boolean } }
  },
  after: ReturnType<typeof toEdgePath>["after"]
) => {
  if (!Array.isArray(json.data)) return { data: toJikan(json.data) }
  const list = json.data
    .filter((a) => !after.onlyTv || a.type === "TV")
    .filter((a) => !after.maxScore || (a.score != null && a.score <= after.maxScore))
    // shortcut: limite e nota máxima filtram só a 1ª página do Jikan-Edge (até 50 itens); paginar se precisar de mais
    .slice(0, after.limit)
  const page = json.meta?.pagination
  return {
    data: list.map(toJikan),
    // o Jikan-Edge não informa o total de páginas, só se existe a próxima
    ...(page && { pagination: { current_page: page.page, has_next_page: page.hasNextPage } }),
  }
}
