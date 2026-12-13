import type { LucideIcon } from "lucide-react"

interface PanelProps {
  title: string
  jp?: string
  icon: LucideIcon
  children: React.ReactNode
  className?: string
  id?: string
}

// caixa com barra de título no estilo dos fansites antigos
export const Panel = ({ title, jp, icon: Icon, children, className = "", id }: PanelProps) => (
  <section id={id} className={`panel ${className}`}>
    <header className="panel-title">
      <Icon size={13} aria-hidden />
      <h2>{title}</h2>
      {jp && (
        <span lang="ja" className="ml-auto font-sans text-[11px] normal-case tracking-normal text-white/70">
          {jp}
        </span>
      )}
    </header>
    <div className="p-3">{children}</div>
  </section>
)
