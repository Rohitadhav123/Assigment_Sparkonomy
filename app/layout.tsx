import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Sparkonomy Dashboard - Invoice Management System',
  description: 'Modern, responsive dashboard for managing invoices, clients, and revenue tracking.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <div className="min-h-screen website-background">
          {children}
        </div>
      </body>
    </html>
  )
}
