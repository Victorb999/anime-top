import Link from "next/link"

export default function NotFound() {
  return (
    <div className="flex flex-col h-[80dvh] items-center justify-center gap-4">
      <h1 className="text-4xl font-bold">404</h1>
      <p>Anime não encontrado.</p>
      <Link
        className="p-2 bg-gradient-to-r from-rose-700 to-pink-700 text-white font-bold rounded-sm duration-200 hover:brightness-150"
        href="/"
      >
        ⬅️ Go back
      </Link>
    </div>
  )
}
