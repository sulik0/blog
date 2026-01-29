'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { getCategories, getPublishedPosts } from '@/lib/data'
import { PostCard } from '@/components/blog/PostCard'
import { Folder, ArrowRight } from 'lucide-react'

export default function CategoriesPage() {
  const [categories, setCategories] = useState<{ name: string; count: number }[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    setCategories(getCategories())
    setIsLoading(false)
  }, [])

  if (isLoading) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center">
        <div className="animate-pulse text-muted-foreground">加载中...</div>
      </div>
    )
  }

  return (
    <div className="animate-fade-in py-12 md:py-16">
      <div className="container-wide">
        {/* Header */}
        <div className="mb-12">
          <h1 className="font-serif text-3xl md:text-4xl font-bold mb-4">文章分类</h1>
          <p className="text-muted-foreground">
            按主题浏览所有文章
          </p>
        </div>

        {/* Categories Grid */}
        {categories.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((category) => (
              <Link
                key={category.name}
                href={`/categories/${encodeURIComponent(category.name)}`}
                className="group p-6 rounded-xl border bg-card hover:border-accent transition-all card-hover"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-accent/10">
                      <Folder className="h-5 w-5 text-accent" />
                    </div>
                    <div>
                      <h2 className="font-serif font-semibold text-lg text-primary group-hover:text-accent transition-colors">
                        {category.name}
                      </h2>
                      <p className="text-sm text-muted-foreground">
                        {category.count} 篇文章
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="h-5 w-5 text-muted-foreground group-hover:text-accent group-hover:translate-x-1 transition-all" />
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <p className="text-muted-foreground">还没有任何分类</p>
          </div>
        )}
      </div>
    </div>
  )
}
