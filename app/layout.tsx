import type { Metadata } from 'next'
import '@/styles/globals.css'

export const metadata: Metadata = {
  title: 'Omar Zahi - Personal Portfolio',
  description: 'Personal portfolio website showcasing achievements, projects, and journey for US college admissions.',
  keywords: ['portfolio', 'student', 'achievements', 'projects', 'college'],
  openGraph: {
    type: 'website',
    url: 'https://omarzhahi.com',
    title: 'Omar Zahi - Personal Portfolio',
    description: 'Discover my achievements, projects, and journey.',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </head>
      <body className="bg-dark-900 text-dark-50">
        {children}
      </body>
    </html>
  )
}
