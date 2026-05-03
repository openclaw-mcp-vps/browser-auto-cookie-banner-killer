import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Cookie Banner Killer – Auto-handle cookie popups',
  description: 'Browser extension that automatically accepts or rejects cookie banners based on your preferences and site reputation.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="1ec3634a-5ab5-4bd5-a6ac-2def0df7f857"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
