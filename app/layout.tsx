import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Vernan - Home',
  description: 'Welcome to Vernan',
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

