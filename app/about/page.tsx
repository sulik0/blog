import { Metadata } from 'next'
import { Mail, Github, Twitter, BookOpen, Code, Coffee } from 'lucide-react'
import Link from 'next/link'

export const metadata: Metadata = {
  title: '关于我',
  description: '了解更多关于博主和这个博客的故事',
}

export default function AboutPage() {
  return (
    <div className="animate-fade-in py-12 md:py-16">
      <div className="container-blog">
        {/* Header */}
        <header className="mb-12">
          <h1 className="font-serif text-3xl md:text-4xl font-bold mb-4">关于我</h1>
          <p className="text-lg text-muted-foreground">
            欢迎来到我的小角落
          </p>
        </header>

        {/* Content */}
        <div className="prose-blog space-y-8">
          <section>
            <h2>你好！</h2>
            <p>
              我是一个热爱写作与分享的人。这个博客是我在互联网上的个人空间，
              不受任何平台的约束，完全由我自己掌控。在这里，我记录自己的想法、
              学习心得，以及生活中的点点滴滴。
            </p>
          </section>

          <section>
            <h2>为什么写博客？</h2>
            <p>
              在这个社交媒体主导的时代，我选择用博客这种「老派」的方式来表达自己。
              因为：
            </p>
            <ul>
              <li>写作帮助我整理思绪，加深对事物的理解</li>
              <li>博客让我拥有内容的完全所有权</li>
              <li>长文章比碎片化信息更有价值</li>
              <li>这是一种与未来自己和他人的深度对话</li>
            </ul>
          </section>

          <section>
            <h2>我写什么？</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 not-prose my-8">
              <div className="p-6 rounded-xl bg-muted/30 text-center">
                <Code className="h-8 w-8 text-accent mx-auto mb-3" />
                <h3 className="font-serif font-semibold mb-2">技术分享</h3>
                <p className="text-sm text-muted-foreground">
                  编程经验、技术探索、工具推荐
                </p>
              </div>
              <div className="p-6 rounded-xl bg-muted/30 text-center">
                <BookOpen className="h-8 w-8 text-accent mx-auto mb-3" />
                <h3 className="font-serif font-semibold mb-2">读书笔记</h3>
                <p className="text-sm text-muted-foreground">
                  好书推荐、阅读心得、思考感悟
                </p>
              </div>
              <div className="p-6 rounded-xl bg-muted/30 text-center">
                <Coffee className="h-8 w-8 text-accent mx-auto mb-3" />
                <h3 className="font-serif font-semibold mb-2">生活随笔</h3>
                <p className="text-sm text-muted-foreground">
                  日常思考、生活感悟、个人成长
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2>联系方式</h2>
            <p>
              如果你想和我交流，欢迎通过以下方式联系我：
            </p>
            <div className="flex flex-wrap gap-4 not-prose mt-6">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-accent text-accent-foreground hover:bg-accent/90 transition-colors"
              >
                <Mail className="h-4 w-4" />
                发送消息
              </Link>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border hover:bg-secondary transition-colors"
              >
                <Github className="h-4 w-4" />
                GitHub
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border hover:bg-secondary transition-colors"
              >
                <Twitter className="h-4 w-4" />
                Twitter
              </a>
            </div>
          </section>

          <section>
            <h2>订阅更新</h2>
            <p>
              如果你喜欢我写的内容，可以通过{' '}
              <Link href="/rss.xml" className="link-accent">
                RSS 订阅
              </Link>{' '}
              来获取最新文章。RSS 是一种开放的订阅方式，让你可以在自己喜欢的阅读器中
              接收更新，不会错过任何一篇新文章。
            </p>
          </section>

          <section className="p-6 rounded-xl bg-accent/5 border border-accent/20">
            <blockquote className="not-prose text-center">
              <p className="text-lg italic text-muted-foreground mb-2">
                &ldquo;写作是思考的延伸，是与未来自己和他人的对话。&rdquo;
              </p>
            </blockquote>
          </section>
        </div>
      </div>
    </div>
  )
}
