# 0xDemonCall.github.io

个人红队技术研究与底层安全笔记站点，基于 Astro 构建并由 GitHub Actions 自动部署至 GitHub Pages。

## 本地开发

```bash
pnpm install
pnpm dev
```

## 新增文章

在 `src/content/posts/` 目录下新建 `.md` 文件即可，示例 Frontmatter：

```markdown
---
title: "文章标题"
description: "一句话摘要"
date: 2026-12-02
category: "Evasion" # 可选: Evasion | Internals | Tooling | PrivEsc | Post-Ex
tags: ["Windows", "Syscalls"]
draft: false
---
```

推送至 `main` 分支后，GitHub Actions 会自动构建并发布到 `https://0xDemonCall.github.io`。
