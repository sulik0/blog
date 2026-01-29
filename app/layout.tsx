import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './index.css'
import { Header } from '@/components/blog/Header'
import { Footer } from '@/components/blog/Footer'
import { ToastProvider } from '@/components/ui/toast'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: {
    default: '我的博客 - 分享想法与生活',
    template: '%s | 我的博客'
  },
  description: '一个分享想法、记录生活的个人博客。在这里，我用文字与世界对话。',
  keywords: ['博客', '写作', '技术', '生活', '个人博客'],
  authors: [{ name: '博主' }],
  openGraph: {
    type: 'website',
    locale: 'zh_CN',
    siteName: '我的博客',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="zh-CN">
      <head>
        <link rel="alternate" type="application/rss+xml" title="我的博客 RSS" href="/rss.xml" />
      </head>
      <body className={`${inter.className} min-h-screen flex flex-col`}>
        <ToastProvider>
          <Header />
          <main className="flex-1">
            {children}
          </main>
          <Footer />
        </ToastProvider>
      </body>
    </html>
  )
}
