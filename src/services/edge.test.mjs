// node --test src/services/edge.test.mjs
import assert from "node:assert/strict"
import { test } from "node:test"
import { toEdgePath, toJikan, toJikanBody } from "./edge.ts"

test("tira parâmetros que o Jikan-Edge recusa", () => {
  assert.equal(toEdgePath("seasons/now?filter=tv&limit=10").edgePath, "seasons/now")
  assert.equal(toEdgePath("top/anime?limit=10&type=tv&filter=airing").edgePath, "top/anime?filter=airing")
  assert.equal(toEdgePath("genres/anime?filter=genres").edgePath, "genres/anime")
  assert.equal(toEdgePath("anime?q=naruto&limit=20&page=1&max_score=9&sort=desc").edgePath, "anime?q=naruto&page=1")
  assert.equal(toEdgePath("anime?limit=20&page=1&q=").edgePath, "anime?page=1&order_by=members")
  assert.equal(toEdgePath("random/anime").edgePath, "random/anime")
})

test("aplica depois o que foi tirado", () => {
  const { after } = toEdgePath("top/anime?limit=2&type=tv&filter=airing")
  const body = toJikanBody(
    { data: [{ malId: 1, type: "Movie" }, { malId: 2, type: "TV" }, { malId: 3, type: "TV" }, { malId: 4, type: "TV" }] },
    after
  )
  assert.deepEqual(body.data.map((a) => a.mal_id), [2, 3])

  const search = toEdgePath("anime?q=x&max_score=8").after
  const found = toJikanBody({ data: [{ malId: 1, score: 9 }, { malId: 2, score: 7 }, { malId: 3, score: null }] }, search)
  assert.deepEqual(found.data.map((a) => a.mal_id), [2])
})

test("converte para o formato da Jikan", () => {
  const a = toJikan({
    malId: 1, title: "Cowboy Bebop", titleEnglish: "Cowboy Bebop EN", imageUrl: "list.jpg",
    images: { small: "s.jpg", medium: "m.jpg", large: "l.jpg" },
    trailer: { youtubeId: "abc", embedUrl: "embed" },
    aired: { from: "1998-04-03", to: null },
  })
  assert.equal(a.mal_id, 1)
  assert.equal(a.images.webp.image_url, "m.jpg")
  assert.equal(a.images.webp.large_image_url, "l.jpg")
  assert.equal(a.titles.find((t) => t.type === "English")?.title, "Cowboy Bebop EN")
  assert.equal(a.trailer.embed_url, "embed")
  assert.equal(a.trailer.images.maximum_image_url, "https://img.youtube.com/vi/abc/maxresdefault.jpg")
  assert.deepEqual(a.aired.prop, { from: { year: 1998 }, to: { year: null } })
  assert.equal(toJikan({ malId: 2, imageUrl: "list.jpg" }).images.webp.image_url, "list.jpg")
})

test("repassa a paginação do Jikan-Edge", () => {
  const { after } = toEdgePath("anime?q=x&page=2")
  const body = toJikanBody({ data: [{ malId: 1 }], meta: { pagination: { page: 2, hasNextPage: true } } }, after)
  assert.deepEqual(body.pagination, { current_page: 2, has_next_page: true })
  assert.equal(toJikanBody({ data: [] }, after).pagination, undefined)
})
