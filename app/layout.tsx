import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ 
  subsets: ['latin'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'CareerEdge - AI-Powered CV & Cover Letter Automation',
  description: 'Automate your job applications with AI-powered CV rewrites and tailored cover letters. ATS-optimized documents that get you noticed by recruiters.',
  keywords: 'CV rewrite, cover letter, ATS optimization, job application, resume writing, AI automation',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {children}
      </body>
    </html>
  )
}