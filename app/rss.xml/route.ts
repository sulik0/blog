import { NextResponse } from 'next/server'

// Sample posts for RSS - in production this would come from a database
const samplePosts = [
  {
    slug: 'welcome-to-my-blog',
    title: '欢迎来到我的博客',
    excerpt: '这是我在互联网上属于自己的空间。在这里，我将分享我的想法、经历和学到的东西...',
    category: '生活',
    publishedAt: new Date().toISOString()
  },
  {
    slug: 'markdown-guide',
    title: 'Markdown 写作指南',
    excerpt: 'Markdown 是一种轻量级的标记语言，让你能用简单的语法写出格式优美的文章...',
    category: '技术',
    publishedAt: new Date(Date.now() - 86400000).toISOString()
  },
  {
    slug: 'thoughts-on-reading',
    title: '关于阅读的一些思考',
    excerpt: '在这个信息爆炸的时代，阅读变得既容易又困难。阅读不仅仅是获取信息，更是一种思维训练...',
    category: '生活',
    publishedAt: new Date(Date.now() - 172800000).toISOString()
  }
]

export async function GET(request: Request) {
  const baseUrl = new URL(request.url).origin

  const items = samplePosts.map(post => `
    <item>
      <title><![CDATA[${post.title}]]></title>
      <link>${baseUrl}/posts/${post.slug}</link>
      <description><![CDATA[${post.excerpt}]]></description>
      <pubDate>${new Date(post.publishedAt).toUTCString()}</pubDate>
      <guid>${baseUrl}/posts/${post.slug}</guid>
      <category>${post.category}</category>
    </item>
  `).join('')

  const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>我的博客</title>
    <link>${baseUrl}</link>
    <description>分享想法与生活的个人博客</description>
    <language>zh-CN</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <atom:link href="${baseUrl}/rss.xml" rel="self" type="application/rss+xml"/>
    ${items}
  </channel>
</rss>`

  return new NextResponse(rss, {
    headers: {
      'Content-Type': 'application/xml',
      'Cache-Control': 'public, max-age=3600',
    },
  })
}
