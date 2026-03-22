import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { AuthProvider } from '@/lib/auth-context'
import { ThemeProvider } from '@/components/providers/theme-provider'
import './globals.css'

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'Elevate CV',
  description: 'Create professional CVs with 30+ customizable templates. Fast, easy, and beautiful.',
  icons: {
    icon: [
      {
        url: '/elevate.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/elevate.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/elevate.png',
        type: 'image/svg+xml',
      },
    ],
    apple: '/elevate.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="font-sans antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <AuthProvider>
            {children}
          </AuthProvider>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}
