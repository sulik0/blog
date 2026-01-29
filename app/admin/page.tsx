'use client'

import { useState, useEffect } from 'react'
import { Post, Comment, ContactMessage } from '@/lib/types'
import { 
  getPosts, 
  createPost, 
  updatePost, 
  deletePost,
  getComments,
  getPendingComments,
  approveComment,
  deleteComment,
  getMessages,
  markMessageAsRead,
  deleteMessage 
} from '@/lib/data'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { useToast } from '@/components/ui/toast'
import { 
  PenLine, 
  FileText, 
  MessageCircle, 
  Mail, 
  Plus,
  Trash2,
  Edit,
  Eye,
  EyeOff,
  Check,
  X,
  ArrowLeft,
  Save
} from 'lucide-react'
import { formatDate } from '@/lib/utils'
import Link from 'next/link'

type Tab = 'posts' | 'comments' | 'messages' | 'editor'

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState<Tab>('posts')
  const [posts, setPosts] = useState<Post[]>([])
  const [comments, setComments] = useState<Comment[]>([])
  const [messages, setMessages] = useState<ContactMessage[]>([])
  const [editingPost, setEditingPost] = useState<Post | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const { showToast } = useToast()

  // Form state for editor
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [category, setCategory] = useState('')
  const [tags, setTags] = useState('')
  const [author, setAuthor] = useState('博主')
  const [published, setPublished] = useState(true)

  useEffect(() => {
    loadData()
  }, [])

  const loadData = () => {
    setPosts(getPosts())
    setComments(getComments())
    setMessages(getMessages())
    setIsLoading(false)
  }

  const resetForm = () => {
    setTitle('')
    setContent('')
    setCategory('')
    setTags('')
    setAuthor('博主')
    setPublished(true)
    setEditingPost(null)
  }

  const handleNewPost = () => {
    resetForm()
    setActiveTab('editor')
  }

  const handleEditPost = (post: Post) => {
    setEditingPost(post)
    setTitle(post.title)
    setContent(post.content)
    setCategory(post.category)
    setTags(post.tags.join(', '))
    setAuthor(post.author)
    setPublished(post.published)
    setActiveTab('editor')
  }

  const handleSavePost = () => {
    if (!title.trim() || !content.trim() || !category.trim()) {
      showToast('请填写标题、内容和分类', 'error')
      return
    }

    const postData = {
      title: title.trim(),
      content: content.trim(),
      category: category.trim(),
      tags: tags.split(',').map(t => t.trim()).filter(t => t),
      author: author.trim() || '博主',
      published
    }

    try {
      if (editingPost) {
        updatePost(editingPost.id, postData)
        showToast('文章已更新', 'success')
      } else {
        createPost(postData)
        showToast('文章已创建', 'success')
      }
      resetForm()
      loadData()
      setActiveTab('posts')
    } catch (error) {
      showToast('保存失败', 'error')
    }
  }

  const handleDeletePost = (id: string) => {
    if (confirm('确定要删除这篇文章吗？')) {
      deletePost(id)
      loadData()
      showToast('文章已删除', 'success')
    }
  }

  const handleTogglePublish = (post: Post) => {
    updatePost(post.id, { published: !post.published })
    loadData()
    showToast(post.published ? '已取消发布' : '已发布', 'success')
  }

  const handleApproveComment = (id: string) => {
    approveComment(id)
    loadData()
    showToast('评论已通过', 'success')
  }

  const handleDeleteComment = (id: string) => {
    if (confirm('确定要删除这条评论吗？')) {
      deleteComment(id)
      loadData()
      showToast('评论已删除', 'success')
    }
  }

  const handleMarkMessageRead = (id: string) => {
    markMessageAsRead(id)
    loadData()
  }

  const handleDeleteMessage = (id: string) => {
    if (confirm('确定要删除这条消息吗？')) {
      deleteMessage(id)
      loadData()
      showToast('消息已删除', 'success')
    }
  }

  const pendingComments = comments.filter(c => !c.approved)
  const unreadMessages = messages.filter(m => !m.read)

  if (isLoading) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center">
        <div className="animate-pulse text-muted-foreground">加载中...</div>
      </div>
    )
  }

  return (
    <div className="animate-fade-in py-8">
      <div className="container-wide">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="font-serif text-2xl md:text-3xl font-bold">管理后台</h1>
            <p className="text-muted-foreground text-sm mt-1">管理你的博客内容</p>
          </div>
          {activeTab !== 'editor' && (
            <Button onClick={handleNewPost} className="gap-2">
              <Plus className="h-4 w-4" />
              写新文章
            </Button>
          )}
        </div>

        {/* Tabs */}
        {activeTab !== 'editor' && (
          <div className="flex gap-1 p-1 bg-muted rounded-lg mb-8 w-fit">
            <button
              onClick={() => setActiveTab('posts')}
              className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                activeTab === 'posts' 
                  ? 'bg-background text-foreground shadow-sm' 
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <FileText className="h-4 w-4" />
              文章 ({posts.length})
            </button>
            <button
              onClick={() => setActiveTab('comments')}
              className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                activeTab === 'comments' 
                  ? 'bg-background text-foreground shadow-sm' 
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <MessageCircle className="h-4 w-4" />
              评论
              {pendingComments.length > 0 && (
                <span className="ml-1 px-1.5 py-0.5 bg-accent text-accent-foreground text-xs rounded-full">
                  {pendingComments.length}
                </span>
              )}
            </button>
            <button
              onClick={() => setActiveTab('messages')}
              className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                activeTab === 'messages' 
                  ? 'bg-background text-foreground shadow-sm' 
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <Mail className="h-4 w-4" />
              消息
              {unreadMessages.length > 0 && (
                <span className="ml-1 px-1.5 py-0.5 bg-accent text-accent-foreground text-xs rounded-full">
                  {unreadMessages.length}
                </span>
              )}
            </button>
          </div>
        )}

        {/* Posts Tab */}
        {activeTab === 'posts' && (
          <div className="space-y-4">
            {posts.length === 0 ? (
              <div className="text-center py-16 border rounded-lg">
                <PenLine className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground mb-4">还没有任何文章</p>
                <Button onClick={handleNewPost}>写第一篇文章</Button>
              </div>
            ) : (
              <div className="border rounded-lg divide-y">
                {posts.map((post) => (
                  <div key={post.id} className="p-4 flex items-center justify-between gap-4">
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-medium truncate">{post.title}</h3>
                        {!post.published && (
                          <span className="px-2 py-0.5 bg-muted text-muted-foreground text-xs rounded">
                            草稿
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {post.category} · {formatDate(post.publishedAt)}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleTogglePublish(post)}
                        title={post.published ? '取消发布' : '发布'}
                      >
                        {post.published ? (
                          <Eye className="h-4 w-4" />
                        ) : (
                          <EyeOff className="h-4 w-4" />
                        )}
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleEditPost(post)}
                        title="编辑"
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleDeletePost(post.id)}
                        title="删除"
                        className="text-destructive hover:text-destructive"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Comments Tab */}
        {activeTab === 'comments' && (
          <div className="space-y-4">
            {pendingComments.length > 0 && (
              <div className="mb-6">
                <h3 className="font-medium mb-3 text-accent">待审核 ({pendingComments.length})</h3>
                <div className="border rounded-lg divide-y">
                  {pendingComments.map((comment) => (
                    <div key={comment.id} className="p-4">
                      <div className="flex items-start justify-between gap-4">
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-medium">{comment.author}</span>
                            <span className="text-xs text-muted-foreground">
                              {formatDate(comment.createdAt)}
                            </span>
                          </div>
                          <p className="text-sm text-muted-foreground mb-2">{comment.email}</p>
                          <p className="text-sm">{comment.content}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleApproveComment(comment.id)}
                            className="text-green-600 hover:text-green-700"
                            title="通过"
                          >
                            <Check className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleDeleteComment(comment.id)}
                            className="text-destructive hover:text-destructive"
                            title="删除"
                          >
                            <X className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <h3 className="font-medium mb-3">已通过的评论</h3>
            {comments.filter(c => c.approved).length === 0 ? (
              <p className="text-center py-8 text-muted-foreground border rounded-lg">
                暂无已通过的评论
              </p>
            ) : (
              <div className="border rounded-lg divide-y">
                {comments.filter(c => c.approved).map((comment) => (
                  <div key={comment.id} className="p-4 flex items-start justify-between gap-4">
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-medium">{comment.author}</span>
                        <span className="text-xs text-muted-foreground">
                          {formatDate(comment.createdAt)}
                        </span>
                      </div>
                      <p className="text-sm">{comment.content}</p>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleDeleteComment(comment.id)}
                      className="text-destructive hover:text-destructive"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Messages Tab */}
        {activeTab === 'messages' && (
          <div className="space-y-4">
            {messages.length === 0 ? (
              <p className="text-center py-16 text-muted-foreground border rounded-lg">
                暂无消息
              </p>
            ) : (
              <div className="border rounded-lg divide-y">
                {messages.map((message) => (
                  <div 
                    key={message.id} 
                    className={`p-4 ${!message.read ? 'bg-accent/5' : ''}`}
                    onClick={() => !message.read && handleMarkMessageRead(message.id)}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-medium">{message.name}</span>
                          {!message.read && (
                            <span className="px-1.5 py-0.5 bg-accent text-accent-foreground text-xs rounded">
                              新
                            </span>
                          )}
                          <span className="text-xs text-muted-foreground">
                            {formatDate(message.createdAt)}
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground mb-1">{message.email}</p>
                        <p className="text-sm font-medium mb-2">{message.subject}</p>
                        <p className="text-sm text-muted-foreground">{message.message}</p>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={(e) => {
                          e.stopPropagation()
                          handleDeleteMessage(message.id)
                        }}
                        className="text-destructive hover:text-destructive"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Editor Tab */}
        {activeTab === 'editor' && (
          <div className="space-y-6">
            <Button
              variant="ghost"
              onClick={() => {
                resetForm()
                setActiveTab('posts')
              }}
              className="gap-2"
            >
              <ArrowLeft className="h-4 w-4" />
              返回文章列表
            </Button>

            <div className="border rounded-lg p-6 space-y-6">
              <h2 className="font-serif text-xl font-semibold">
                {editingPost ? '编辑文章' : '写新文章'}
              </h2>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">标题 *</label>
                  <Input
                    placeholder="文章标题"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">分类 *</label>
                    <Input
                      placeholder="如：技术、生活"
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">标签</label>
                    <Input
                      placeholder="用逗号分隔"
                      value={tags}
                      onChange={(e) => setTags(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">作者</label>
                    <Input
                      placeholder="作者名"
                      value={author}
                      onChange={(e) => setAuthor(e.target.value)}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">内容 * (支持 Markdown)</label>
                  <Textarea
                    placeholder="用 Markdown 写作..."
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    rows={20}
                    className="font-mono text-sm"
                  />
                </div>

                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="published"
                    checked={published}
                    onChange={(e) => setPublished(e.target.checked)}
                    className="rounded border-input"
                  />
                  <label htmlFor="published" className="text-sm">
                    立即发布
                  </label>
                </div>
              </div>

              <div className="flex gap-4 pt-4 border-t">
                <Button onClick={handleSavePost} className="gap-2">
                  <Save className="h-4 w-4" />
                  {editingPost ? '保存更改' : '发布文章'}
                </Button>
                <Button
                  variant="outline"
                  onClick={() => {
                    resetForm()
                    setActiveTab('posts')
                  }}
                >
                  取消
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
