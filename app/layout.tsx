import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Narrative — Turn Metrics into Investor-Ready Updates',
  description: 'Connect your analytics tools and generate AI-powered narrative summaries of metric changes for investor updates. Built for startup founders and growth teams.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="95d133bb-bd9a-410a-9419-b0f96eed126b"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">
        {children}
      </body>
    </html>
  )
}
