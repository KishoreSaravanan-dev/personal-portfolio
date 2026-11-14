import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Sora, Inter, Playfair_Display } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from '@/components/portfolio/theme-context'

const sora = Sora({ subsets: ['latin'], variable: '--font-sora', display: 'swap' })
const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' })
const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  style: ['normal', 'italic'],
  display: 'swap',
})

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://kishore-portfolio.vercel.app'

export const metadata: Metadata = {
  title: 'Kishore S | Full Stack Developer & AI Engineer',
  description:
    'Explore the portfolio of Kishore S, a Full Stack Developer and AI Engineer building web applications, AI-powered tools, and practical software solutions.',
  keywords: [
    'Kishore S',
    'Kishore Saravanan',
    'Full Stack Developer',
    'AI Engineer',
    'React',
    'Next.js',
    'FastAPI',
    'Python',
    'TypeScript',
    'Tailwind CSS',
    'Zustand',
    'Machine Learning',
    'Chennai',
    'Software Engineer',
  ],
  authors: [{ name: 'Kishore S', url: 'https://github.com/Kishore-Procode' }],
  creator: 'Kishore S',
  metadataBase: new URL(siteUrl),

  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteUrl,
    title: 'Kishore S | Full Stack Developer & AI Engineer',
    description:
      'Explore the portfolio of Kishore S, a Full Stack Developer and AI Engineer building web applications, AI-powered tools, and practical software solutions.',
    siteName: 'Kishore S Portfolio',
    images: [
      {
        url: '/portfolio/brand/kishore-portrait.webp',
        width: 800,
        height: 800,
        alt: 'Kishore S - Full Stack Developer & AI Engineer',
      },
    ],
  },

  twitter: {
    card: 'summary_large_image',
    title: 'Kishore S | Full Stack Developer & AI Engineer',
    description:
      'Explore the portfolio of Kishore S, a Full Stack Developer and AI Engineer building web applications, AI-powered tools, and practical software solutions.',
    images: ['/portfolio/brand/kishore-portrait.webp'],
  },

  icons: {
    icon: [
      {
        url: '/portfolio/brand/ks-mark.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/portfolio/brand/ks-mark.svg',
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark light',
  themeColor: '#080811',
}

const themeScript = `
(function() {
  try {
    var stored = localStorage.getItem('kishore_theme') || 'dark';
    document.documentElement.setAttribute('data-theme', stored);
    if (stored === 'light') {
      document.documentElement.classList.remove('dark');
      document.documentElement.classList.add('light');
    } else {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
    }
  } catch (e) {}
})();
`

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`dark bg-background text-foreground ${sora.variable} ${inter.variable} ${playfair.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="antialiased font-sans bg-background text-foreground selection:bg-primary/20 selection:text-foreground overflow-x-hidden">
        <ThemeProvider>
          {children}
        </ThemeProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
