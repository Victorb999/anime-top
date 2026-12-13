import { fetchJikan } from "@/services/jikan"

export async function GET(
  request: Request,
  { params }: { params: Promise<{ path: string[] }> }
) {
  const { path } = await params
  const { search } = new URL(request.url)

  try {
    const { status, body } = await fetchJikan(path.join("/") + search)
    return new Response(body, {
      status,
      headers: { "Content-Type": "application/json" },
    })
  } catch (error) {
    console.error((error as Error).message)
    return Response.json({ error: "Jikan API indisponível" }, { status: 502 })
  }
}
