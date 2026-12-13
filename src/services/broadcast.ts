const DAYS = ["Sundays", "Mondays", "Tuesdays", "Wednesdays", "Thursdays", "Fridays", "Saturdays"]
const JST = 9 * 3600e3 // o Japão não tem horário de verão

// Próxima exibição de um anime ("Fridays" às "23:00" JST), como Date de verdade.
export const nextAiring = (
  broadcast: { day?: string; time?: string; timezone?: string } = {},
  now = new Date()
) => {
  const day = DAYS.indexOf(broadcast.day ?? "")
  const [h, m] = (broadcast.time ?? "").split(":").map(Number)
  if (day < 0 || !/^\d{1,2}:\d{2}$/.test(broadcast.time ?? "")) return null
  if (broadcast.timezone && broadcast.timezone !== "JST") return null

  const jst = new Date(now.getTime() + JST) // relógio do Japão, lido pelos campos UTC
  const next = new Date(
    Date.UTC(jst.getUTCFullYear(), jst.getUTCMonth(), jst.getUTCDate() + ((day - jst.getUTCDay() + 7) % 7), h, m)
  )
  if (next <= jst) next.setUTCDate(next.getUTCDate() + 7)
  return new Date(next.getTime() - JST)
}
