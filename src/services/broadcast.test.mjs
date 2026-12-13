// node --test src/services/broadcast.test.mjs
import assert from "node:assert/strict"
import { test } from "node:test"
import { nextAiring } from "./broadcast.ts"

const fri23 = { day: "Fridays", time: "23:00", timezone: "JST" }

test("acha a próxima exibição em horário do Japão", () => {
  // quinta 12:00 UTC = quinta 21:00 JST → sexta 23:00 JST = sexta 14:00 UTC
  assert.equal(nextAiring(fri23, new Date("2026-12-10T12:00Z")).toISOString(), "2026-12-11T14:00:00.000Z")
  // sexta 15:00 UTC = sábado 00:00 JST: já passou, vai pra semana seguinte
  assert.equal(nextAiring(fri23, new Date("2026-12-11T15:00Z")).toISOString(), "2026-12-18T14:00:00.000Z")
  // virada de dia: sexta 23:00 JST cai às 14:00 UTC ainda na sexta
  assert.equal(nextAiring({ day: "Sundays", time: "01:30" }, new Date("2026-12-12T10:00Z")).toISOString(), "2026-12-12T16:30:00.000Z")
})

test("sem dia ou horário não inventa data", () => {
  assert.equal(nextAiring({ day: "Unknown" }), null)
  assert.equal(nextAiring({ day: "Fridays" }), null)
  assert.equal(nextAiring(undefined), null)
})
