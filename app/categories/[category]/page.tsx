'use client'

import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import { Post } from '@/lib/types'
import { getPostsByCategory } from '@/lib/data'
import { PostCard } from '@/components/blog/PostCard'
import { ArrowLeft, Folder } from 'lucide-react'

export default function CategoryPage() {
  const params = useParams()
  const category = decodeURIComponent(params.category as string)
  const [posts, setPosts] = useState<Post[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    setPosts(getPostsByCategory(category))
    setIsLoading(false)
  }, [category])

  if (isLoading) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center">
        <div className="animate-pulse text-muted-foreground">加载中...</div>
      </div>
    )
  }

  return (
    <div className="animate-fade-in py-12 md:py-16">
      <div className="container-blog">
        {/* Back Link */}
        <Link
          href="/categories"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-accent transition-colors mb-8"
        >
          <ArrowLeft className="h-4 w-4" />
          所有分类
        </Link>

        {/* Header */}
        <div className="mb-12 flex items-center gap-4">
          <div className="p-3 rounded-xl bg-accent/10">
            <Folder className="h-6 w-6 text-accent" />
          </div>
          <div>
            <h1 className="font-serif text-3xl md:text-4xl font-bold">{category}</h1>
            <p className="text-muted-foreground">
              {posts.length} 篇文章
            </p>
          </div>
        </div>

        {/* Posts */}
        {posts.length > 0 ? (
          <div className="divide-y divide-border/50">
            {posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <p className="text-muted-foreground">该分类下还没有文章</p>
            <Link href="/" className="text-accent hover:underline mt-2 inline-block">
              返回首页
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}
