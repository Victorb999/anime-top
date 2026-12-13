import Logo from "@/assets/logo.svg"
import { Heart, House, Search, Users } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { RandomAnime } from "../RandomAnime/RandomAnime"
import { ThemeToggle } from "../ThemeToggle/ThemeToggle"

const tickerText =
  "★ Welcome to Anime Top ★ Seasonal charts, top rankings and search ★ Data refreshed every hour ★ Can't decide? Roll the dice ★ "

export const Header = () => {
  return (
    <header>
      <div className="relative overflow-hidden scanlines border-b border-line">
        {/* katakana gigante de fundo, só decoração */}
        <span
          aria-hidden
          lang="ja"
          className="absolute -right-4 -bottom-6 font-display text-[7rem] sm:text-[9rem] leading-none text-pink-600/10 select-none whitespace-nowrap"
        >
          アニメトップ
        </span>
        <div className="relative max-w-6xl mx-auto px-4 py-6 sm:py-8">
          <Link href="/" className="group inline-flex items-center gap-4">
            <Image
              src={Logo}
              width={56}
              height={56}
              alt=""
              className="transition-transform duration-300 ease-out group-hover:rotate-[-8deg]"
            />
            <div>
              <span className="block font-display text-3xl sm:text-4xl tracking-wide">
                ANIME TOP
              </span>
              <span className="block font-pixel text-[10px] uppercase tracking-[0.2em] text-pink-400">
                アニメ · rankings · seasons · search
              </span>
            </div>
          </Link>
        </div>
      </div>

      <nav className="sticky top-0 z-20 bg-ink/90 backdrop-blur border-b border-line">
        <div className="max-w-6xl mx-auto px-4 h-11 flex items-center gap-3 sm:gap-4">
          <Link
            href="/"
            className="flex items-center gap-1.5 font-pixel text-xs uppercase hover:text-pink-400 transition-colors"
          >
            <House size={14} aria-hidden /> Home
          </Link>
          <Link
            href="/#search"
            className="flex items-center gap-1.5 font-pixel text-xs uppercase hover:text-pink-400 transition-colors"
          >
            <Search size={14} aria-hidden /> Search
          </Link>
          {/* no celular fica só o ícone, senão a barra estoura */}
          <Link
            href="/characters"
            aria-label="Characters"
            className="flex items-center gap-1.5 font-pixel text-xs uppercase hover:text-pink-400 transition-colors"
          >
            <Users size={14} aria-hidden /> <span className="hidden sm:inline">Characters</span>
          </Link>
          <Link
            href="/my-list"
            aria-label="My list"
            className="flex items-center gap-1.5 font-pixel text-xs uppercase hover:text-pink-400 transition-colors"
          >
            <Heart size={14} aria-hidden /> <span className="hidden sm:inline">My list</span>
          </Link>
          <div
            className="ticker-wrap hidden md:block flex-1 overflow-hidden border-x border-line px-2"
            aria-hidden
          >
            <div className="ticker w-max whitespace-nowrap font-pixel text-[10px] uppercase text-white/50">
              {tickerText}
              {tickerText}
            </div>
          </div>
          <div className="ml-auto md:ml-0 flex items-center gap-2">
            <ThemeToggle />
            <RandomAnime />
          </div>
        </div>
      </nav>
    </header>
  )
}
