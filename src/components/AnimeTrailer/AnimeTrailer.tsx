export const AnimeTrailer = ({ trailer }: { trailer: string }) => (
  <iframe
    src={`${trailer}&output=embed`}
    title="Trailer"
    className="w-full aspect-video rounded-lg"
    allowFullScreen
  />
)
