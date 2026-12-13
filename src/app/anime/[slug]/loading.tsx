// skeleton da página do anime enquanto o servidor busca os dados
export default function Loading() {
  return (
    <div className="flex flex-col sm:flex-row gap-4 p-4 justify-center items-center sm:items-start animate-pulse" aria-busy="true" aria-label="Loading">
      <div className="w-[300px] h-[425px] max-w-full rounded bg-white/10" />
      <div className="flex flex-col gap-3 p-2 w-full max-w-[500px]">
        <div className="h-6 w-3/4 rounded bg-white/10" />
        <div className="h-6 w-1/2 rounded bg-white/10" />
        {Array.from({ length: 7 }, (_, i) => (
          <div key={i} className="h-4 w-1/3 rounded bg-white/10" />
        ))}
        <div className="h-24 rounded bg-white/10 mt-2" />
      </div>
    </div>
  )
}
