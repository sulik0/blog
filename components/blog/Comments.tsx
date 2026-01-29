'use client'

import { useState } from 'react'
import { Comment } from '@/lib/types'
import { formatDate } from '@/lib/utils'
import { createComment, getCommentsByPostId } from '@/lib/data'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { useToast } from '@/components/ui/toast'
import { MessageCircle, Send, User } from 'lucide-react'

interface CommentsProps {
  postId: string
  initialComments: Comment[]
}

export function Comments({ postId, initialComments }: CommentsProps) {
  const [comments, setComments] = useState<Comment[]>(initialComments)
  const [author, setAuthor] = useState('')
  const [email, setEmail] = useState('')
  const [content, setContent] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { showToast } = useToast()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!author.trim() || !email.trim() || !content.trim()) {
      showToast('请填写所有必填字段', 'error')
      return
    }

    setIsSubmitting(true)
    
    try {
      createComment({
        postId,
        author: author.trim(),
        email: email.trim(),
        content: content.trim()
      })
      
      showToast('评论已提交，等待审核后显示', 'success')
      setAuthor('')
      setEmail('')
      setContent('')
    } catch (error) {
      showToast('提交失败，请稍后重试', 'error')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section className="mt-16 pt-8 border-t">
      <h2 className="font-serif text-2xl font-bold mb-8 flex items-center gap-2">
        <MessageCircle className="h-6 w-6 text-accent" />
        评论 ({comments.length})
      </h2>

      {/* Comment Form */}
      <form onSubmit={handleSubmit} className="mb-12 space-y-4 p-6 rounded-lg bg-muted/30">
        <h3 className="font-medium text-primary mb-4">留下你的想法</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            placeholder="你的名字 *"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            required
          />
          <Input
            type="email"
            placeholder="邮箱地址 *"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <Textarea
          placeholder="写下你的评论... *"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          rows={4}
          required
        />
        <div className="flex justify-between items-center">
          <p className="text-xs text-muted-foreground">
            评论需要审核后才会显示
          </p>
          <Button type="submit" disabled={isSubmitting} className="gap-2">
            <Send className="h-4 w-4" />
            {isSubmitting ? '提交中...' : '提交评论'}
          </Button>
        </div>
      </form>

      {/* Comments List */}
      <div className="space-y-6">
        {comments.length === 0 ? (
          <p className="text-center text-muted-foreground py-8">
            还没有评论，来留下第一条吧！
          </p>
        ) : (
          comments.map((comment) => (
            <div key={comment.id} className="p-4 rounded-lg bg-card border">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center flex-shrink-0">
                  <User className="h-5 w-5 text-secondary-foreground" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="font-medium text-primary">{comment.author}</span>
                    <span className="text-xs text-muted-foreground">
                      {formatDate(comment.createdAt)}
                    </span>
                  </div>
                  <p className="text-muted-foreground leading-relaxed whitespace-pre-wrap">
                    {comment.content}
                  </p>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </section>
  )
}
