import type { Metadata } from "next"
import { Bebas_Neue, Outfit } from "next/font/google"
import "./globals.css"

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
  display: "swap",
})

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
})

export const metadata: Metadata = {
  title: "FitCoach — AI Fitness Coach",
  description:
    "Your personal AI fitness coach. Expert guidance on workouts, nutrition, and habit building.",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${bebasNeue.variable} ${outfit.variable} h-full`}>
      <body className="font-body antialiased h-full bg-[#0a0a0a]">{children}</body>
    </html>
  )
}
