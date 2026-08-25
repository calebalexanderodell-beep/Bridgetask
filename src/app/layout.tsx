import './globals.css'
import React from 'react'

export const metadata = {
  title: 'Bridgetask',
  description: 'Job-posting marketplace',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="min-h-screen">
          <header className="bg-white shadow">
            <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
              <h1 className="text-3xl font-bold">Bridgetask</h1>
            </div>
          </header>
          <main className="max-w-7xl mx-auto p-4">{children}</main>
        </div>
      </body>
    </html>
  )
}
