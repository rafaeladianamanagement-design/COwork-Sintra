import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'COwork Sintra - Coworking Space',
  description: 'Modern coworking space in Sintra, Portugal. Flexible workspaces, meeting rooms, and networking opportunities for professionals and entrepreneurs.',
  keywords: 'coworking, sintra, workspace, office, meeting rooms, networking',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
