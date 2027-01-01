import type { Metadata } from "next"
import localFont from "next/font/local"
import { Analytics } from "@vercel/analytics/next"
import { profile } from "@/lib/content"
import "./globals.css"

const archivo = localFont({
  src: "./fonts/archivo.woff2",
  weight: "100 900",
  declarations: [{ prop: "font-stretch", value: "62% 125%" }],
  variable: "--font-archivo",
})

const title = "Eyob Tadele, Backend Software Engineer"

export const metadata: Metadata = {
  metadataBase: new URL("https://eyob-dev-portfolio.vercel.app"),
  title,
  description: profile.intro,
  openGraph: { title, description: profile.intro, url: "/", type: "profile" },
  icons: { icon: "/icon.svg" },
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={archivo.variable}>
      <body className="font-sans antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
