# Citypop 城市流行音乐博客

Citypop（シティポップ）是 1970-80 年代在日本兴起的一种流行音乐流派。本项目是一个展示 Citypop 音乐文化的非营利性前端网站。

## 技术栈

- **Vue 3** + **TypeScript** — Composition API + `<script setup>`
- **Vite 6** — 极速开发/构建
- **Tailwind CSS 3** — 响应式样式
- **Vue Router 4** — 多级页面路由

## 功能

- 首页 Hero 视觉区 + 精选音乐人 + 精选专辑
- Citypop 介绍页 — 流派详解 + 编年史时间线
- 音乐人列表 & 详情页
- 专辑列表 & 详情页（含曲目表和模拟播放器）
- 响应式设计，适配移动端和桌面端

## 视觉设计

- **配色**：深色夜景基底 + 落日暖橙/玫瑰金渐变
- **字体**：Playfair Display（标题）+ DM Sans（正文）
- **动画**：黑胶唱片旋转、浮动音符、卡片悬停、页面过渡

## 本地开发

```bash
npm install
npm run dev
```

访问 http://localhost:5173 查看效果。

## 构建

```bash
npm run build
```

构建产物在 `dist/` 目录。
