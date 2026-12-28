import type React from "react"
import type { Metadata } from "next"
import { Inter, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { PHProvider, PostHogPageview } from "./providers"
import "./globals.css"

const _inter = Inter({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono" })

export const metadata: Metadata = {
  metadataBase: new URL("https://portfolio-facundodelboca.vercel.app"),
  title: "Facundo Del Boca — Ingeniero en Sistemas · Full Stack Developer",
  description:
    "Portfolio de Facundo Del Boca, Ingeniero en Sistemas de Información y Desarrollador Full Stack con experiencia en Java (Spring Boot), React, Node.js y arquitecturas escalables.",
  keywords: [
    "Facundo Del Boca",
    "Ingeniero en Sistemas",
    "Ingeniero en Sistemas de Información",
    "Information Systems Engineer",
    "Full Stack Developer",
    "Backend Developer",
    "Java",
    "Spring Boot",
    "React",
    "Node.js",
    "Next.js",
    "UTN FRC",
    "Córdoba",
  ],
  authors: [{ name: "Facundo Del Boca", url: "https://github.com/facudelboca" }],
  openGraph: {
    type: "website",
    locale: "es_AR",
    alternateLocale: ["en_US"],
    url: "https://portfolio-facundodelboca.vercel.app",
    siteName: "Facundo Del Boca — Portfolio",
    title: "Facundo Del Boca — Ingeniero en Sistemas · Full Stack Developer",
    description:
      "Ingeniero en Sistemas de Información y Desarrollador Full Stack especializado en Java (Spring Boot), React y Node.js.",
    images: [
      {
        url: "/Foto.jpg",
        width: 800,
        height: 800,
        alt: "Facundo Del Boca — Ingeniero en Sistemas y Full Stack Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Facundo Del Boca — Ingeniero en Sistemas · Full Stack Developer",
    description:
      "Ingeniero en Sistemas de Información y Desarrollador Full Stack especializado en Java (Spring Boot), React y Node.js.",
    images: ["/Foto.jpg"],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body className={`font-sans antialiased ${_inter.className} ${_geistMono.variable}`} suppressHydrationWarning>
        <PHProvider>
          <PostHogPageview />
          {children}
          <Analytics />
        </PHProvider>
      </body>
    </html>
  )
}
