# 我的 Hexo 博客

使用 [Hexo](https://hexo.io/zh-cn/) 搭建的个人博客，当前使用官方默认主题 Landscape。

**公网地址：<https://ry12gh.github.io/>**

## 本地预览

最简单的办法：双击本目录里的 `start-blog.cmd`，然后打开：

<http://localhost:4000/>

也可以在终端中手动运行（本机的 Node 位于 `E:\新建文件夹`）：

```powershell
cd C:\Users\Test\Documents\deepseek-harness\default-workspace\hexo-blog
& 'E:\新建文件夹\node.exe' '.\node_modules\hexo\bin\hexo' server
```

## 写文章

```powershell
& 'E:\新建文件夹\node.exe' '.\node_modules\hexo\bin\hexo' new post "文章标题"
```

文章会生成在 `source/_posts/` 下，用 Markdown 编写即可。

## 生成静态页面

```powershell
& 'E:\新建文件夹\node.exe' '.\node_modules\hexo\bin\hexo' clean
& 'E:\新建文件夹\node.exe' '.\node_modules\hexo\bin\hexo' generate
```

生成后的静态文件在 `public/` 目录，可以直接上传到任意静态网站空间。

## 内容在哪里改

| 想改什么 | 文件 |
|---|---|
| 博客标题、副标题、作者、语言、网址 | `_config.yml` |
| 主题菜单、小工具、"阅读全文"文字 | `_config.landscape.yml` |
| 文章 | `source/_posts/*.md` |
| 关于页 | `source/about/index.md` |

当前标题、作者是通用占位（`我的博客`、`博主`），可在 `_config.yml` 中改成自己的。

## 发布到公网

改完文章或设置后，双击本目录里的 **`deploy-blog.cmd`**，等窗口显示 `Published` 即可。大约一两分钟后刷新：

<https://ry12gh.github.io/>

也可以在终端手动运行：

```powershell
cd C:\Users\Test\Documents\deepseek-harness\default-workspace\hexo-blog
$env:Path = 'E:\新建文件夹;E:\02_软件\git\Git\cmd;' + $env:Path
& 'E:\新建文件夹\node.exe' '.\node_modules\hexo\bin\hexo' deploy
```

## 部署配置

- 公网网址：<https://ry12gh.github.io/>
- GitHub 仓库：<https://github.com/Ry12gh/Ry12gh.github.io>
- 发布分支：`main`（里面是生成的网页，不要手动改；下次发布会覆盖）
- 源码备份分支：`source`（Hexo 源文件；不含 `node_modules` 和生成的 `public`）
- 博客源文件：本机 `hexo-blog` 目录
- 部署插件：`hexo-deployer-git`
- 认证方式：已添加本机 SSH 公钥 `Hexo Blog Deploy` 到 GitHub
- GitHub Pages 的发布来源：`main` 分支的 `/ (root)`

参考：[Hexo 中文文档](https://hexo.io/zh-cn/docs/) · [一键部署](https://hexo.io/zh-cn/docs/one-command-deployment)
