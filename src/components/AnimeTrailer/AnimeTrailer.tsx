export const AnimeTrailer = ({ trailer }: { trailer: string }) => (
  <iframe
    // a URL da API vem com autoplay=1; o trailer só toca quando a pessoa clica
    src={trailer.replace("autoplay=1", "autoplay=0")}
    title="Trailer"
    className="w-full aspect-video rounded-lg"
    allowFullScreen
  />
)
