# Personal Blog - 个人博客系统

这是一个基于 Next.js 14 构建的现代化个人博客系统。它采用了简约的设计风格，提供了完整的博客发布、分类、标签管理以及评论功能。

## ✨ 特性

- **现代化技术栈**：使用 Next.js 14 (App Router), Tailwind CSS, TypeScript。
- **响应式设计**：完美适配手机、平板及桌面端。
- **Markdown 支持**：文章内容支持完整的 Markdown 语法，使用 `marked` 进行解析。
- **分类与标签**：便捷的博文归档与检索功能。
- **评论系统**：支持读者留言及博主审核。
- **RSS 订阅**：内置 RSS Feed 生成，方便读者通过阅读器订阅。
- **管理后台**：内置简单的管理页面 (`/admin`)，用于发布文章和管理评论。当前使用 `localStorage` 在浏览器端持久化数据，无需配置数据库即可快速体验。
- **联系表单**：支持读者通过联系页面发送消息。
- **极速性能**：利用 Next.js 的服务端渲染与组件优化，提供极佳的访问体验。

## 🛠️ 技术栈

- **框架**: [Next.js 14](https://nextjs.org/)
- **样式**: [Tailwind CSS](https://tailwindcss.com/)
- **图标**: [Lucide React](https://lucide.dev/)
- **数据持久化**: `localStorage` (客户端存储，适合轻量级个人使用)
- **其他**: `date-fns` (日期格式化), `marked` (Markdown 解析)

## 🚀 快速开始

### 1. 克隆项目

```bash
git clone https://github.com/[your-username]/personal-blog.git
cd personal-blog
```

### 2. 安装依赖

```bash
npm install
```

### 3. 启动开发服务器

```bash
npm run dev
```

现在访问 [http://localhost:3000](http://localhost:3000) 即可查看你的博客。

## 📁 目录结构

- `app/`: Next.js 路由与页面组件。
- `components/`: 可复用的 UI 组件及博客专用组件。
- `lib/`: 数据处理逻辑、工具函数及类型定义。
- `public/`: 静态资源文件。

## 📝 待办事项 (TODO)

- [ ] 集成真正的后端数据库 (如 MongoDB 或 PostgreSQL)。
- [ ] 增加搜索功能。
- [ ] 支持暗黑模式。
- [ ] 完善 SEO 优化。

## 📄 开源协议

本项目采用 [MIT License](LICENSE) 协议。
