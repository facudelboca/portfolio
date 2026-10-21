import type React from "react"
import type { Metadata } from "next"
import { Inter, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { PHProvider, PostHogPageview } from "./providers"
import "./globals.css"

const _inter = Inter({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Facundo Del Boca — Full Stack Developer",
  description: "Portfolio personal de Facundo Del Boca, Desarrollador Full Stack con experiencia en Java (Spring Boot), React y Node.js.",
  generator: "next.js",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`font-sans antialiased ${_inter.className}`} suppressHydrationWarning>
        <PHProvider>
          <PostHogPageview />
          {children}
          <Analytics />
        </PHProvider>
      </body>
    </html>
  )
}
