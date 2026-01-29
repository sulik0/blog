'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Post } from '@/lib/types'
import { getPublishedPosts, getCategories, getTags } from '@/lib/data'
import { PostCard } from '@/components/blog/PostCard'
import { ArrowRight, BookOpen, Tag, Folder } from 'lucide-react'

export default function HomePage() {
  const [posts, setPosts] = useState<Post[]>([])
  const [categories, setCategories] = useState<{ name: string; count: number }[]>([])
  const [tags, setTags] = useState<{ name: string; count: number }[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    setPosts(getPublishedPosts())
    setCategories(getCategories())
    setTags(getTags())
    setIsLoading(false)
  }, [])

  if (isLoading) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center">
        <div className="animate-pulse text-muted-foreground">加载中...</div>
      </div>
    )
  }

  const featuredPost = posts[0]
  const recentPosts = posts.slice(1, 6)

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="py-16 md:py-24 border-b">
        <div className="container-blog text-center space-y-6">
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-primary leading-tight">
            欢迎来到我的博客
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            一个分享想法、记录生活的个人空间。在这里，我用文字与世界对话。
          </p>
          <div className="flex flex-wrap justify-center gap-4 pt-4">
            <Link
              href="/about"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
            >
              <BookOpen className="h-4 w-4" />
              了解更多
            </Link>
            <Link
              href="/rss.xml"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-input hover:bg-accent hover:text-accent-foreground transition-colors"
            >
              订阅 RSS
            </Link>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16">
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Posts Column */}
            <div className="lg:col-span-2 space-y-12">
              {/* Featured Post */}
              {featuredPost && (
                <div>
                  <h2 className="font-serif text-sm font-medium uppercase tracking-wider text-muted-foreground mb-6">
                    精选文章
                  </h2>
                  <PostCard post={featuredPost} featured />
                </div>
              )}

              {/* Recent Posts */}
              {recentPosts.length > 0 && (
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="font-serif text-sm font-medium uppercase tracking-wider text-muted-foreground">
                      最新文章
                    </h2>
                    <Link
                      href="/categories"
                      className="text-sm text-accent hover:underline inline-flex items-center gap-1"
                    >
                      查看全部
                      <ArrowRight className="h-3 w-3" />
                    </Link>
                  </div>
                  <div className="divide-y divide-border/50">
                    {recentPosts.map((post) => (
                      <PostCard key={post.id} post={post} />
                    ))}
                  </div>
                </div>
              )}

              {posts.length === 0 && (
                <div className="text-center py-16">
                  <p className="text-muted-foreground">还没有发布任何文章</p>
                  <Link href="/admin" className="text-accent hover:underline mt-2 inline-block">
                    去写第一篇文章
                  </Link>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <aside className="space-y-8">
              {/* Categories */}
              <div className="p-6 rounded-xl bg-muted/30">
                <h3 className="font-serif font-semibold text-primary mb-4 flex items-center gap-2">
                  <Folder className="h-4 w-4 text-accent" />
                  分类
                </h3>
                {categories.length > 0 ? (
                  <ul className="space-y-2">
                    {categories.map((category) => (
                      <li key={category.name}>
                        <Link
                          href={`/categories/${encodeURIComponent(category.name)}`}
                          className="flex items-center justify-between py-2 text-muted-foreground hover:text-accent transition-colors"
                        >
                          <span>{category.name}</span>
                          <span className="text-xs bg-secondary px-2 py-0.5 rounded-full">
                            {category.count}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-sm text-muted-foreground">暂无分类</p>
                )}
              </div>

              {/* Tags */}
              <div className="p-6 rounded-xl bg-muted/30">
                <h3 className="font-serif font-semibold text-primary mb-4 flex items-center gap-2">
                  <Tag className="h-4 w-4 text-accent" />
                  标签
                </h3>
                {tags.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {tags.map((tag) => (
                      <Link
                        key={tag.name}
                        href={`/tags/${encodeURIComponent(tag.name)}`}
                        className="tag"
                      >
                        {tag.name}
                      </Link>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground">暂无标签</p>
                )}
              </div>

              {/* About Widget */}
              <div className="p-6 rounded-xl border bg-card">
                <h3 className="font-serif font-semibold text-primary mb-3">关于博主</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                  热爱写作与分享，相信文字的力量。在这个小角落记录生活的点滴与思考。
                </p>
                <Link
                  href="/about"
                  className="text-sm text-accent hover:underline inline-flex items-center gap-1"
                >
                  了解更多
                  <ArrowRight className="h-3 w-3" />
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  )
}
