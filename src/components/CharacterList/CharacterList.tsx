/* eslint-disable @next/next/no-img-element */
import Link from "next/link"
import { Character } from "@/services/types"

// MAL escreve "Sobrenome, Nome"; aqui fica na ordem de leitura
const displayName = (name: string) => name.split(", ").reverse().join(" ")

export const CharacterList = ({ characters }: { characters: Character[] }) => (
  <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 xl:grid-cols-6 gap-3">
    {characters.map((character, index) => (
      <Link
        key={`${character.mal_id}-${index}`}
        href={`/characters/${character.mal_id}`}
        style={{ "--i": index } as React.CSSProperties}
        className="fade-in group flex flex-col bg-ink border border-line transition-[border-color,transform] duration-150 ease-out
        hover:border-pink-600 hover:-translate-y-0.5 active:translate-y-0
        focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-500"
      >
        <div className="aspect-[3/4] overflow-hidden scanlines">
          <img src={character.imageUrl} alt="" loading="lazy" className="w-full h-full object-cover" />
        </div>
        <span className="px-2 py-1.5 text-xs leading-snug line-clamp-2 min-h-[2.75rem] group-hover:text-pink-200">
          {displayName(character.name)}
        </span>
      </Link>
    ))}
  </div>
)
