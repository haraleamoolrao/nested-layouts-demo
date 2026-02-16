import './globals.css'
import type { Metadata } from 'next'
import Header from '@/components/Header'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: 'Nested Layouts Demo',
  description: 'Learn how nested layouts work in Next.js',
}
{/*Hello world*/}
export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        {/* ROOT LAYOUT - This wraps the entire app */}
        <div className="min-h-screen flex flex-col">
          {/* Global Header */}
          <Header />

          {/* Global Navigation */}
          <Navbar />

          {/* Main Content Area - Children will render here */}
          <main className="flex-1">
            {children}
          </main>

          {/* Global Footer */}
          <Footer />
        </div>
      </body>
    </html>
  )
}
