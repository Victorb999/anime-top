"use client"
import Link from "next/link"

export default function Error({ reset }: { reset: () => void }) {
  return (
    <div className="flex flex-col h-[80dvh] items-center justify-center gap-4">
      <h1 className="text-2xl font-bold">A API de animes não respondeu</h1>
      <p>Pode estar fora do ar. Tente de novo em alguns minutos.</p>
      <div className="flex gap-2">
        <button
          onClick={reset}
          className="p-2 bg-gradient-to-r from-rose-700 to-pink-700 text-white font-bold rounded-sm duration-200 hover:brightness-150"
        >
          Tentar de novo
        </button>
        <Link className="p-2 border border-rose-700 rounded-sm" href="/">
          ⬅️ Go back
        </Link>
      </div>
    </div>
  )
}
