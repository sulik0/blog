'use client'

import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import { marked } from 'marked'
import { Post, Comment } from '@/lib/types'
import { getPostBySlug, getCommentsByPostId } from '@/lib/data'
import { formatDate } from '@/lib/utils'
import { Comments } from '@/components/blog/Comments'
import { Calendar, Clock, Tag, ArrowLeft, Share2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useToast } from '@/components/ui/toast'

export default function PostPage() {
  const params = useParams()
  const slug = params.slug as string
  const [post, setPost] = useState<Post | null>(null)
  const [comments, setComments] = useState<Comment[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const { showToast } = useToast()

  useEffect(() => {
    const foundPost = getPostBySlug(slug)
    if (foundPost) {
      setPost(foundPost)
      setComments(getCommentsByPostId(foundPost.id))
    }
    setIsLoading(false)
  }, [slug])

  const handleShare = async () => {
    if (navigator.share && post) {
      try {
        await navigator.share({
          title: post.title,
          text: post.excerpt,
          url: window.location.href,
        })
      } catch (err) {
        // User cancelled or error
      }
    } else {
      // Fallback: copy to clipboard
      await navigator.clipboard.writeText(window.location.href)
      showToast('链接已复制到剪贴板', 'success')
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center">
        <div className="animate-pulse text-muted-foreground">加载中...</div>
      </div>
    )
  }

  if (!post) {
    return (
      <div className="min-h-[50vh] flex flex-col items-center justify-center gap-4">
        <h1 className="font-serif text-2xl font-bold">文章未找到</h1>
        <p className="text-muted-foreground">抱歉，您访问的文章不存在或已被删除。</p>
        <Link href="/" className="text-accent hover:underline">
          返回首页
        </Link>
      </div>
    )
  }

  const htmlContent = marked(post.content)

  return (
    <article className="animate-fade-in">
      {/* Header */}
      <header className="py-12 md:py-16 border-b">
        <div className="container-blog">
          {/* Back Link */}
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-accent transition-colors mb-8"
          >
            <ArrowLeft className="h-4 w-4" />
            返回首页
          </Link>

          {/* Category */}
          <Link
            href={`/categories/${encodeURIComponent(post.category)}`}
            className="inline-block text-sm font-medium uppercase tracking-wider text-accent hover:text-accent/80 transition-colors mb-4"
          >
            {post.category}
          </Link>

          {/* Title */}
          <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-6">
            {post.title}
          </h1>

          {/* Meta */}
          <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-6">
            <div className="flex items-center gap-1.5">
              <Calendar className="h-4 w-4" />
              <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
            </div>
            <div className="flex items-center gap-1.5">
              <Clock className="h-4 w-4" />
              <span>{post.readingTime} 分钟阅读</span>
            </div>
            <span>·</span>
            <span>作者: {post.author}</span>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap items-center gap-2">
            <Tag className="h-4 w-4 text-muted-foreground" />
            {post.tags.map((tag) => (
              <Link
                key={tag}
                href={`/tags/${encodeURIComponent(tag)}`}
                className="tag"
              >
                {tag}
              </Link>
            ))}
          </div>
        </div>
      </header>

      {/* Content */}
      <div className="py-12">
        <div className="container-blog">
          <div
            className="prose-blog"
            dangerouslySetInnerHTML={{ __html: htmlContent }}
          />

          {/* Share */}
          <div className="mt-12 pt-8 border-t flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              如果你喜欢这篇文章，欢迎分享给朋友。
            </p>
            <Button variant="outline" size="sm" onClick={handleShare} className="gap-2">
              <Share2 className="h-4 w-4" />
              分享
            </Button>
          </div>

          {/* Comments */}
          <Comments postId={post.id} initialComments={comments} />
        </div>
      </div>
    </article>
  )
}
