import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: "Don't Press The Button",
  description: 'Seriously, do not press it.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
