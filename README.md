# 智简

一个现代化的在线简历生成工具，支持多种模板风格、AI 智能优化和一键导出 PDF/图片。

## 功能特点

- 实时预览：所见即所得的编辑体验，A4 标准尺寸预览
- 多种模板：提供现代、经典、极简三种专业模板风格
- AI 优化：集成 Google Gemini AI，智能优化简历文案
- 头像上传：支持上传个人头像，自动适配各模板
- 数据持久化：自动保存到浏览器本地存储，刷新不丢失
- 导出功能：支持导出为 PDF 或高清图片
- 频率限制：内置请求限流保护，防止 API 滥用

## 技术栈

- React 19.2 + TypeScript
- Vite 6.2 - 快速构建工具
- Tailwind CSS - 样式框架
- Google Gemini AI - 文案优化
- html2canvas - 图片导出
- Lucide React - 图标库

## 快速开始

### 环境要求

- Node.js 16.0 或更高版本
- npm 或 yarn 包管理器

### 安装步骤

1. 克隆项目
```bash
git clone <your-repo-url>
cd ai-resume-builder
```

2. 安装依赖
```bash
npm install
```

3. 配置 API 密钥

在项目根目录创建 `.env.local` 文件：
```env
GEMINI_API_KEY=你的_Gemini_API_密钥
```

获取 API 密钥：访问 [Google AI Studio](https://aistudio.google.com/app/apikey)

4. 启动开发服务器
```bash
npm run dev
```

应用将在 http://localhost:3000 启动

### 构建生产版本

```bash
npm run build
```

构建产物将输出到 `dist` 目录

### 预览生产构建

```bash
npm run preview
```

## 项目结构

```
├── components/
│   ├── Editor/          # 简历编辑器组件
│   ├── Preview/         # 简历预览组件
│   ├── ui/              # UI 组件库
│   └── RateLimitIndicator.tsx  # 频率限制指示器
├── services/
│   └── geminiService.ts # Gemini AI 服务
├── types.ts             # TypeScript 类型定义
├── constants.ts         # 常量和初始数据
├── App.tsx              # 主应用组件
├── index.html           # HTML 入口
└── vite.config.ts       # Vite 配置
```

## 使用说明

### 编辑简历

1. 点击左侧编辑器的各个部分展开编辑
2. 填写个人信息、工作经历、教育背景等
3. 点击"AI 润色"按钮优化文案（需要 API 密钥）
4. 右侧实时预览简历效果

### 切换模板

在顶部导航栏选择模板风格：
- 现代：深色头部，侧边栏布局
- 经典：居中对齐，传统排版
- 极简：简约设计，留白充足

### 上传头像

1. 在"基本信息"部分点击"上传头像"
2. 选择图片文件（支持 JPG、PNG，最大 2MB）
3. 头像会自动显示在简历中

### 导出简历

- 导出 PDF：点击"导出 PDF"按钮，使用浏览器打印功能保存
- 导出图片：点击"导出图片"按钮，下载高清 PNG 图片

## API 频率限制

为保护 API 配额，系统内置频率限制：
- 默认限制：每分钟 10 次 AI 优化请求
- 超限提示：显示剩余等待时间
- 可视化指示器：实时显示剩余次数

详细说明请查看 [RATE_LIMIT.md](./RATE_LIMIT.md)

## 部署指南

支持部署到 Vercel、Netlify、Cloudflare Pages 等平台。

### Vercel 部署（推荐）

1. 推送代码到 GitHub
2. 在 Vercel 导入项目
3. 添加环境变量 `GEMINI_API_KEY`
4. 点击部署

详细部署说明请查看 [DEPLOYMENT.md](./DEPLOYMENT.md)

## 安全建议

- 不要将 `.env.local` 提交到 Git（已在 .gitignore 中）
- 在 Google AI Studio 为 API 密钥设置 HTTP referrer 限制
- 设置每日配额上限，防止滥用
- 生产环境建议使用后端代理隐藏 API 密钥

## 常见问题

**Q: AI 优化功能不工作？**

A: 检查 `.env.local` 中的 `GEMINI_API_KEY` 是否正确配置

**Q: 如何修改频率限制？**

A: 编辑 `services/geminiService.ts` 中的 `RATE_LIMIT` 配置

**Q: 导出的 PDF 没有内容？**

A: 确保浏览器允许打印，并在打印对话框中选择"保存为 PDF"

**Q: 数据会丢失吗？**

A: 数据自动保存在浏览器 localStorage 中，除非清除浏览器数据

## 开发计划

- [ ] 支持更多简历模板
- [ ] 添加简历评分功能
- [ ] 支持导入现有简历
- [ ] 多语言支持
- [ ] 在线分享功能

## 许可证

MIT License

## 贡献

欢迎提交 Issue 和 Pull Request！

## 联系方式

如有问题或建议，请通过 GitHub Issues 联系。