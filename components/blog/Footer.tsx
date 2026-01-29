import Link from 'next/link'
import { Rss, Github, Twitter, Mail } from 'lucide-react'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t bg-muted/30">
      <div className="container-wide py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="font-serif text-xl font-bold tracking-tight text-primary">
              我的博客
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed">
              一个分享想法、记录生活的个人空间。在这里，我用文字与世界对话。
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-serif font-semibold text-primary">快速链接</h3>
            <nav className="flex flex-col space-y-2">
              <Link href="/" className="text-sm text-muted-foreground hover:text-accent transition-colors">
                首页
              </Link>
              <Link href="/categories" className="text-sm text-muted-foreground hover:text-accent transition-colors">
                分类
              </Link>
              <Link href="/about" className="text-sm text-muted-foreground hover:text-accent transition-colors">
                关于
              </Link>
              <Link href="/contact" className="text-sm text-muted-foreground hover:text-accent transition-colors">
                联系
              </Link>
              <Link href="/admin" className="text-sm text-muted-foreground hover:text-accent transition-colors">
                管理后台
              </Link>
            </nav>
          </div>

          {/* Connect */}
          <div className="space-y-4">
            <h3 className="font-serif font-semibold text-primary">保持联系</h3>
            <div className="flex items-center space-x-4">
              <Link
                href="/rss.xml"
                className="p-2 rounded-full bg-secondary text-secondary-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
                title="RSS 订阅"
              >
                <Rss className="h-4 w-4" />
              </Link>
              <Link
                href="mailto:hello@example.com"
                className="p-2 rounded-full bg-secondary text-secondary-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
                title="邮箱"
              >
                <Mail className="h-4 w-4" />
              </Link>
              <Link
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full bg-secondary text-secondary-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
                title="GitHub"
              >
                <Github className="h-4 w-4" />
              </Link>
              <Link
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full bg-secondary text-secondary-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
                title="Twitter"
              >
                <Twitter className="h-4 w-4" />
              </Link>
            </div>
            <p className="text-sm text-muted-foreground">
              订阅 RSS 获取最新文章更新
            </p>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 pt-8 border-t border-border/50">
          <p className="text-center text-sm text-muted-foreground">
            © {currentYear} 我的博客. 保留所有权利.
          </p>
        </div>
      </div>
    </footer>
  )
}
