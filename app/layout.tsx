import type {Metadata} from "next"
import "./globals.css"
import {neuePlak} from "@/lib/fonts"

export const metadata: Metadata = {
  title: "SpendFi - All-in-One Crypto Debit & Exchange Solution",
  description:
    "Spend-Fi lets you manage crypto and fiat seamlessly with a debit card, transfer, and exchange options. Enjoy fast transactions, rewards, and future gift card purchases.",
  keywords: [
    "crypto",
    "debit card",
    "exchange",
    "cryptocurrency",
    "finance",
    "blockchain",
  ],
  openGraph: {
    title: "SpendFi - All-in-One Crypto Debit & Exchange Solution",
    description: "Manage crypto and fiat seamlessly with SpendFi",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${neuePlak.variable} antialiased`}>{children}</body>
    </html>
  )
}
