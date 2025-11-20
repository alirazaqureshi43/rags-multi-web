import React from "react"
import { DM_Sans, Space_Grotesk } from "next/font/google"
import "./globals.css"
import ConditionalLayout from "@/components/common/ConditionalLayout"

const dmSans = DM_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-dm-sans",
})

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-space-grotesk",
})

export const metadata = {
  title: "UNIRAGS - The universal solution for all your cleaning needs",
  description: "UNIRAGS - The universal solution for all your cleaning needs",
  viewport: "width=device-width, initial-scale=1",
}

export default function RootLayout({children}) {
  return (
    <html lang="en" className={`${dmSans.variable} ${spaceGrotesk.variable} antialiased`}>
      <body>
        <ConditionalLayout>
          {children}
        </ConditionalLayout>
      </body>
    </html>
  )
}
