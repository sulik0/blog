import Link from 'next/link'
import { Calendar, Clock, ArrowRight } from 'lucide-react'
import { Post } from '@/lib/types'
import { formatDate } from '@/lib/utils'

interface PostCardProps {
  post: Post
  featured?: boolean
}

export function PostCard({ post, featured = false }: PostCardProps) {
  if (featured) {
    return (
      <article className="group relative overflow-hidden rounded-xl border bg-card p-8 card-hover">
        <div className="space-y-4">
          {/* Category */}
          <Link
            href={`/categories/${encodeURIComponent(post.category)}`}
            className="inline-block text-xs font-medium uppercase tracking-wider text-accent hover:text-accent/80 transition-colors"
          >
            {post.category}
          </Link>

          {/* Title */}
          <h2 className="font-serif text-2xl md:text-3xl font-bold leading-tight">
            <Link
              href={`/posts/${post.slug}`}
              className="text-primary hover:text-accent transition-colors"
            >
              {post.title}
            </Link>
          </h2>

          {/* Excerpt */}
          <p className="text-muted-foreground leading-relaxed line-clamp-3">
            {post.excerpt}
          </p>

          {/* Meta */}
          <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1.5">
              <Calendar className="h-4 w-4" />
              <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
            </div>
            <div className="flex items-center gap-1.5">
              <Clock className="h-4 w-4" />
              <span>{post.readingTime} 分钟阅读</span>
            </div>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 pt-2">
            {post.tags.slice(0, 3).map((tag) => (
              <Link
                key={tag}
                href={`/tags/${encodeURIComponent(tag)}`}
                className="tag"
              >
                {tag}
              </Link>
            ))}
          </div>

          {/* Read More */}
          <Link
            href={`/posts/${post.slug}`}
            className="inline-flex items-center gap-2 text-sm font-medium text-accent hover:gap-3 transition-all group-hover:underline"
          >
            阅读全文
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </article>
    )
  }

  return (
    <article className="group py-6 border-b border-border/50 last:border-0">
      <div className="space-y-3">
        {/* Category & Date */}
        <div className="flex items-center gap-3 text-sm">
          <Link
            href={`/categories/${encodeURIComponent(post.category)}`}
            className="font-medium text-accent hover:text-accent/80 transition-colors"
          >
            {post.category}
          </Link>
          <span className="text-muted-foreground">·</span>
          <time dateTime={post.publishedAt} className="text-muted-foreground">
            {formatDate(post.publishedAt)}
          </time>
          <span className="text-muted-foreground">·</span>
          <span className="text-muted-foreground">{post.readingTime} 分钟</span>
        </div>

        {/* Title */}
        <h2 className="font-serif text-xl font-semibold leading-tight">
          <Link
            href={`/posts/${post.slug}`}
            className="text-primary hover:text-accent transition-colors"
          >
            {post.title}
          </Link>
        </h2>

        {/* Excerpt */}
        <p className="text-muted-foreground leading-relaxed line-clamp-2">
          {post.excerpt}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap items-center gap-2">
          {post.tags.slice(0, 3).map((tag) => (
            <Link
              key={tag}
              href={`/tags/${encodeURIComponent(tag)}`}
              className="text-xs text-muted-foreground hover:text-accent transition-colors"
            >
              #{tag}
            </Link>
          ))}
        </div>
      </div>
    </article>
  )
}
