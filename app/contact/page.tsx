'use client'

import { useState } from 'react'
import { Metadata } from 'next'
import { createMessage } from '@/lib/data'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { useToast } from '@/components/ui/toast'
import { Send, Mail, MessageCircle } from 'lucide-react'

export default function ContactPage() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [subject, setSubject] = useState('')
  const [message, setMessage] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { showToast } = useToast()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!name.trim() || !email.trim() || !subject.trim() || !message.trim()) {
      showToast('请填写所有必填字段', 'error')
      return
    }

    setIsSubmitting(true)
    
    try {
      createMessage({
        name: name.trim(),
        email: email.trim(),
        subject: subject.trim(),
        message: message.trim()
      })
      
      showToast('消息已发送！我会尽快回复。', 'success')
      setName('')
      setEmail('')
      setSubject('')
      setMessage('')
    } catch (error) {
      showToast('发送失败，请稍后重试', 'error')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="animate-fade-in py-12 md:py-16">
      <div className="container-blog">
        {/* Header */}
        <header className="mb-12 text-center">
          <h1 className="font-serif text-3xl md:text-4xl font-bold mb-4">联系我</h1>
          <p className="text-lg text-muted-foreground max-w-xl mx-auto">
            有问题、建议或者只是想打个招呼？欢迎给我留言！
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-8">
            <div className="p-6 rounded-xl bg-muted/30">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-accent/10">
                  <Mail className="h-5 w-5 text-accent" />
                </div>
                <div>
                  <h3 className="font-serif font-semibold mb-1">邮件联系</h3>
                  <p className="text-sm text-muted-foreground mb-2">
                    对于正式的沟通，可以发送邮件
                  </p>
                  <a href="mailto:hello@example.com" className="text-accent hover:underline">
                    hello@example.com
                  </a>
                </div>
              </div>
            </div>

            <div className="p-6 rounded-xl bg-muted/30">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-accent/10">
                  <MessageCircle className="h-5 w-5 text-accent" />
                </div>
                <div>
                  <h3 className="font-serif font-semibold mb-1">文章评论</h3>
                  <p className="text-sm text-muted-foreground">
                    也可以在文章下方留言，我会定期查看并回复
                  </p>
                </div>
              </div>
            </div>

            <div className="p-6 rounded-xl border bg-card">
              <h3 className="font-serif font-semibold mb-3">回复时间</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                我通常会在 1-2 个工作日内回复消息。如果是紧急事项，
                建议直接发送邮件。感谢你的耐心等待！
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium mb-2">
                  你的名字 *
                </label>
                <Input
                  id="name"
                  placeholder="请输入你的名字"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium mb-2">
                  邮箱地址 *
                </label>
                <Input
                  id="email"
                  type="email"
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-medium mb-2">
                  主题 *
                </label>
                <Input
                  id="subject"
                  placeholder="消息主题"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  required
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium mb-2">
                  消息内容 *
                </label>
                <Textarea
                  id="message"
                  placeholder="写下你想说的..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  rows={6}
                  required
                />
              </div>
            </div>

            <Button
              type="submit"
              disabled={isSubmitting}
              className="w-full gap-2"
              size="lg"
            >
              <Send className="h-4 w-4" />
              {isSubmitting ? '发送中...' : '发送消息'}
            </Button>
          </form>
        </div>
      </div>
    </div>
  )
}
