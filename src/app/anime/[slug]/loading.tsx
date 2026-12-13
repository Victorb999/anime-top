// skeleton da página do anime enquanto o servidor busca os dados
export default function Loading() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-6 animate-pulse" aria-busy="true" aria-label="Loading">
      <div className="h-3 w-40 mb-4 rounded-sm bg-white/10" />
      <div className="grid gap-6 md:grid-cols-[240px_minmax(0,1fr)] items-start">
        <div className="flex flex-col gap-4">
          <div className="panel p-1.5"><div className="aspect-[2/3] bg-white/5" /></div>
          <div className="panel h-40" />
        </div>
        <div className="flex flex-col gap-5">
          <div className="h-9 w-3/4 rounded-sm bg-white/10" />
          <div className="h-5 w-1/2 rounded-sm bg-white/10" />
          <div className="h-10 w-48 rounded-sm bg-white/10" />
          <div className="panel h-48" />
        </div>
      </div>
    </div>
  )
}
