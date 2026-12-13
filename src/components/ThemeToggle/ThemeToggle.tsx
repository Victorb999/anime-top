"use client"
import { useEffect, useState } from "react"
import { Moon, Sun } from "lucide-react"

// o tema inicial é posto por um script no layout (salvo ou o do sistema); aqui só lê e troca
export const ThemeToggle = () => {
  const [theme, setTheme] = useState<string>()
  useEffect(() => setTheme(document.documentElement.dataset.theme), [])

  const toggle = () => {
    const next = theme === "light" ? "dark" : "light"
    document.documentElement.dataset.theme = next
    localStorage.setItem("theme", next)
    setTheme(next)
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={theme === "light" ? "Switch to dark theme" : "Switch to light theme"}
      className="grid place-items-center w-8 h-8 border border-line hover:border-pink-600 hover:text-pink-400 transition-colors
      focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-500"
    >
      {theme === "light" ? <Moon size={15} aria-hidden /> : <Sun size={15} aria-hidden />}
    </button>
  )
}
