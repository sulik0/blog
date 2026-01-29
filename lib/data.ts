'use client'

import { Post, Comment, ContactMessage } from './types'
import { calculateReadingTime, generateSlug, generateExcerpt } from './utils'

// Storage keys
const POSTS_KEY = 'blog_posts'
const COMMENTS_KEY = 'blog_comments'
const MESSAGES_KEY = 'blog_messages'

// Sample posts for initial data
const samplePosts: Post[] = [
  {
    id: '1',
    slug: 'welcome-to-my-blog',
    title: '欢迎来到我的博客',
    content: `# 欢迎来到我的博客

这是我在互联网上属于自己的空间。在这里，我将分享我的想法、经历和学到的东西。

## 为什么要写博客？

写作是整理思绪的最佳方式之一。当我们把想法写下来时，我们被迫更清晰地思考。这个博客不仅是与他人分享的平台，也是我自己学习和成长的记录。

### 我会写什么？

- **技术文章**：分享编程经验和学习心得
- **生活感悟**：记录日常生活中的思考
- **读书笔记**：好书值得被更多人知道
- **项目分享**：展示我正在做的有趣项目

## 保持联系

如果你对我写的内容感兴趣，欢迎订阅 RSS 或者在文章下方留言。每一条评论我都会认真阅读。

> "写作是思考的延伸，是与未来自己和他人的对话。"

期待与你的交流！`,
    excerpt: '这是我在互联网上属于自己的空间。在这里，我将分享我的想法、经历和学到的东西...',
    category: '生活',
    tags: ['博客', '写作', '开始'],
    author: '博主',
    publishedAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    published: true,
    readingTime: 2
  },
  {
    id: '2',
    slug: 'markdown-guide',
    title: 'Markdown 写作指南',
    content: `# Markdown 写作指南

Markdown 是一种轻量级的标记语言，让你能用简单的语法写出格式优美的文章。

## 基础语法

### 标题

使用 \`#\` 来创建标题，\`#\` 的数量代表标题级别：

\`\`\`markdown
# 一级标题
## 二级标题
### 三级标题
\`\`\`

### 强调

- **粗体**：使用 \`**文字**\`
- *斜体*：使用 \`*文字*\`
- ~~删除线~~：使用 \`~~文字~~\`

### 列表

无序列表使用 \`-\` 或 \`*\`：

- 项目一
- 项目二
- 项目三

有序列表使用数字：

1. 第一步
2. 第二步
3. 第三步

### 链接和图片

\`\`\`markdown
[链接文字](https://example.com)
![图片描述](image-url.jpg)
\`\`\`

### 代码

行内代码使用反引号：\`code\`

代码块使用三个反引号：

\`\`\`javascript
function hello() {
  console.log('Hello, World!')
}
\`\`\`

### 引用

> 这是一段引用文字。
> 可以跨越多行。

## 进阶技巧

掌握了基础语法后，你就可以专注于内容本身，而不是格式。Markdown 的简洁让写作变得更加纯粹。

祝你写作愉快！`,
    excerpt: 'Markdown 是一种轻量级的标记语言，让你能用简单的语法写出格式优美的文章...',
    category: '技术',
    tags: ['Markdown', '写作', '教程'],
    author: '博主',
    publishedAt: new Date(Date.now() - 86400000).toISOString(),
    updatedAt: new Date(Date.now() - 86400000).toISOString(),
    published: true,
    readingTime: 3
  },
  {
    id: '3',
    slug: 'thoughts-on-reading',
    title: '关于阅读的一些思考',
    content: `# 关于阅读的一些思考

在这个信息爆炸的时代，阅读变得既容易又困难。容易是因为我们随时随地都能获取内容，困难是因为深度阅读需要越来越多的刻意练习。

## 阅读的价值

阅读不仅仅是获取信息，更是一种思维训练。当我们阅读一本好书时，我们实际上在与作者进行一场跨越时空的对话。

### 书籍的独特之处

与短视频和社交媒体不同，书籍提供了：

1. **深度思考的空间**：作者有足够的篇幅展开论述
2. **连贯的知识体系**：而非碎片化的信息
3. **经过时间检验的智慧**：经典之所以成为经典

## 如何培养阅读习惯

- 每天固定一个阅读时间
- 从感兴趣的主题开始
- 做读书笔记，加深理解
- 与他人分享和讨论

> "读书是在别人思想的帮助下，建立起自己的思想。" — 鲁巴金

## 我的阅读清单

最近在读的几本书：

- 《思考，快与慢》
- 《原则》
- 《人类简史》

欢迎在评论区分享你最近在读什么！`,
    excerpt: '在这个信息爆炸的时代，阅读变得既容易又困难。阅读不仅仅是获取信息，更是一种思维训练...',
    category: '生活',
    tags: ['阅读', '思考', '书籍'],
    author: '博主',
    publishedAt: new Date(Date.now() - 172800000).toISOString(),
    updatedAt: new Date(Date.now() - 172800000).toISOString(),
    published: true,
    readingTime: 3
  }
]

// Initialize data in localStorage
function initializeData() {
  if (typeof window === 'undefined') return
  
  if (!localStorage.getItem(POSTS_KEY)) {
    localStorage.setItem(POSTS_KEY, JSON.stringify(samplePosts))
  }
  if (!localStorage.getItem(COMMENTS_KEY)) {
    localStorage.setItem(COMMENTS_KEY, JSON.stringify([]))
  }
  if (!localStorage.getItem(MESSAGES_KEY)) {
    localStorage.setItem(MESSAGES_KEY, JSON.stringify([]))
  }
}

// Posts CRUD
export function getPosts(): Post[] {
  if (typeof window === 'undefined') return samplePosts
  initializeData()
  const data = localStorage.getItem(POSTS_KEY)
  return data ? JSON.parse(data) : samplePosts
}

export function getPublishedPosts(): Post[] {
  return getPosts().filter(p => p.published).sort((a, b) => 
    new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  )
}

export function getPostBySlug(slug: string): Post | undefined {
  return getPosts().find(p => p.slug === slug)
}

export function getPostsByCategory(category: string): Post[] {
  return getPublishedPosts().filter(p => p.category === category)
}

export function getPostsByTag(tag: string): Post[] {
  return getPublishedPosts().filter(p => p.tags.includes(tag))
}

export function createPost(data: Omit<Post, 'id' | 'slug' | 'readingTime' | 'excerpt' | 'publishedAt' | 'updatedAt'>): Post {
  const posts = getPosts()
  const newPost: Post = {
    ...data,
    id: Date.now().toString(),
    slug: generateSlug(data.title),
    excerpt: generateExcerpt(data.content),
    readingTime: calculateReadingTime(data.content),
    publishedAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
  posts.push(newPost)
  localStorage.setItem(POSTS_KEY, JSON.stringify(posts))
  return newPost
}

export function updatePost(id: string, data: Partial<Post>): Post | undefined {
  const posts = getPosts()
  const index = posts.findIndex(p => p.id === id)
  if (index === -1) return undefined
  
  const updated = {
    ...posts[index],
    ...data,
    updatedAt: new Date().toISOString(),
    slug: data.title ? generateSlug(data.title) : posts[index].slug,
    excerpt: data.content ? generateExcerpt(data.content) : posts[index].excerpt,
    readingTime: data.content ? calculateReadingTime(data.content) : posts[index].readingTime
  }
  posts[index] = updated
  localStorage.setItem(POSTS_KEY, JSON.stringify(posts))
  return updated
}

export function deletePost(id: string): boolean {
  const posts = getPosts()
  const filtered = posts.filter(p => p.id !== id)
  if (filtered.length === posts.length) return false
  localStorage.setItem(POSTS_KEY, JSON.stringify(filtered))
  return true
}

// Categories and Tags
export function getCategories(): { name: string; count: number }[] {
  const posts = getPublishedPosts()
  const categoryMap = new Map<string, number>()
  posts.forEach(p => {
    categoryMap.set(p.category, (categoryMap.get(p.category) || 0) + 1)
  })
  return Array.from(categoryMap.entries()).map(([name, count]) => ({ name, count }))
}

export function getTags(): { name: string; count: number }[] {
  const posts = getPublishedPosts()
  const tagMap = new Map<string, number>()
  posts.forEach(p => {
    p.tags.forEach(tag => {
      tagMap.set(tag, (tagMap.get(tag) || 0) + 1)
    })
  })
  return Array.from(tagMap.entries()).map(([name, count]) => ({ name, count }))
}

// Comments CRUD
export function getComments(): Comment[] {
  if (typeof window === 'undefined') return []
  initializeData()
  const data = localStorage.getItem(COMMENTS_KEY)
  return data ? JSON.parse(data) : []
}

export function getCommentsByPostId(postId: string): Comment[] {
  return getComments()
    .filter(c => c.postId === postId && c.approved)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
}

export function getPendingComments(): Comment[] {
  return getComments().filter(c => !c.approved)
}

export function createComment(data: Omit<Comment, 'id' | 'createdAt' | 'approved'>): Comment {
  const comments = getComments()
  const newComment: Comment = {
    ...data,
    id: Date.now().toString(),
    createdAt: new Date().toISOString(),
    approved: false
  }
  comments.push(newComment)
  localStorage.setItem(COMMENTS_KEY, JSON.stringify(comments))
  return newComment
}

export function approveComment(id: string): boolean {
  const comments = getComments()
  const index = comments.findIndex(c => c.id === id)
  if (index === -1) return false
  comments[index].approved = true
  localStorage.setItem(COMMENTS_KEY, JSON.stringify(comments))
  return true
}

export function deleteComment(id: string): boolean {
  const comments = getComments()
  const filtered = comments.filter(c => c.id !== id)
  if (filtered.length === comments.length) return false
  localStorage.setItem(COMMENTS_KEY, JSON.stringify(filtered))
  return true
}

// Contact Messages
export function getMessages(): ContactMessage[] {
  if (typeof window === 'undefined') return []
  initializeData()
  const data = localStorage.getItem(MESSAGES_KEY)
  return data ? JSON.parse(data) : []
}

export function createMessage(data: Omit<ContactMessage, 'id' | 'createdAt' | 'read'>): ContactMessage {
  const messages = getMessages()
  const newMessage: ContactMessage = {
    ...data,
    id: Date.now().toString(),
    createdAt: new Date().toISOString(),
    read: false
  }
  messages.push(newMessage)
  localStorage.setItem(MESSAGES_KEY, JSON.stringify(messages))
  return newMessage
}

export function markMessageAsRead(id: string): boolean {
  const messages = getMessages()
  const index = messages.findIndex(m => m.id === id)
  if (index === -1) return false
  messages[index].read = true
  localStorage.setItem(MESSAGES_KEY, JSON.stringify(messages))
  return true
}

export function deleteMessage(id: string): boolean {
  const messages = getMessages()
  const filtered = messages.filter(m => m.id !== id)
  if (filtered.length === messages.length) return false
  localStorage.setItem(MESSAGES_KEY, JSON.stringify(filtered))
  return true
}

// Generate RSS Feed
export function generateRSSFeed(baseUrl: string): string {
  const posts = getPublishedPosts()
  const items = posts.map(post => `
    <item>
      <title><![CDATA[${post.title}]]></title>
      <link>${baseUrl}/posts/${post.slug}</link>
      <description><![CDATA[${post.excerpt}]]></description>
      <pubDate>${new Date(post.publishedAt).toUTCString()}</pubDate>
      <guid>${baseUrl}/posts/${post.slug}</guid>
      <category>${post.category}</category>
    </item>
  `).join('')

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>我的博客</title>
    <link>${baseUrl}</link>
    <description>分享想法与生活</description>
    <language>zh-CN</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <atom:link href="${baseUrl}/rss.xml" rel="self" type="application/rss+xml"/>
    ${items}
  </channel>
</rss>`
}
