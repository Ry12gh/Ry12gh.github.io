---
title: Hexo 常用命令
date: 2026-12-19 15:20:00
tags:
  - Hexo
  - 教程
categories:
  - 建站
description: 记录 Hexo 日常写作、预览、生成和发布的常用命令。
cover: /images/cover-hexo-guide.jpg
---

这篇记录 Hexo 日常写作和预览最常用的几条命令。

## 写一篇新文章

在博客目录里运行：

```bash
hexo new post "文章标题"
```

新文件会生成在 `source/_posts/` 目录中，直接用任意 Markdown 编辑器打开就能写。

## 本地预览

```bash
hexo server
```

然后打开 [http://localhost:4000/](http://localhost:4000/) 查看效果。修改文章后刷新页面即可。

## 生成静态文件

```bash
hexo generate
```

生成结果在 `public/` 目录里，可以把它部署到任意静态网站空间。

## 清理后重新生成

```bash
hexo clean
hexo generate
```

## 站点设置

- 站点标题、作者、语言等：`_config.yml`
- 主题菜单、封面和配色：`_config.butterfly.yml`
- 文章源文件：`source/_posts/`
- 独立页面：`source/` 下的对应目录

更详细的说明见 [Hexo 官方中文文档](https://hexo.io/zh-cn/docs/)。
