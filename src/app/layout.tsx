import { Header } from "@/components/Header/Header";
import "./globals.css";
import type { Metadata } from "next";
import { Dela_Gothic_One, Inter, Silkscreen } from "next/font/google";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const display = Dela_Gothic_One({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display",
});
const pixel = Silkscreen({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-pixel",
});

export const metadata: Metadata = {
  title: "Anime Top",
  description: "List Animes",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    // o script põe o tema antes da pintura, por isso o html muda no cliente
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{document.documentElement.dataset.theme=localStorage.getItem("theme")||(matchMedia("(prefers-color-scheme: light)").matches?"light":"dark")}catch(e){}`,
          }}
        />
      </head>
      <body
        className={`${inter.variable} ${display.variable} ${pixel.variable} font-sans min-h-dvh flex flex-col`}
      >
        <Header />
        <div className="flex-1">{children}</div>
        <footer className="border-t border-line mt-10 py-4 text-center font-pixel text-[10px] uppercase tracking-wider text-white/40">
          Data: MyAnimeList via Jikan-Edge · Best viewed at 1024×768 ;)
        </footer>
      </body>
    </html>
  );
}
