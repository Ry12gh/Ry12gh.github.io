# ryi 的 Hexo 博客

使用 [Hexo](https://hexo.io/zh-cn/) 搭建的个人博客，当前使用 Butterfly 主题，整体是取自动漫插画的粉蓝浅色系。

**公网地址：<https://ryi.wsq127.top/>**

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
| 主题首页、封面、侧栏、配色、轮播句子 | `_config.butterfly.yml` |
| 首页标题卡、头像隐藏、关于页插画样式 | `source/css/custom.css` |
| 文章 | `source/_posts/*.md` |
| 关于页 | `source/about/index.md` |
| 配图 | `source/images/` |

当前站点标题为 `ryi的博客`，作者为 `ryi`。头像暂时留空隐藏；等收到头像后，设置 `_config.butterfly.yml` 的 `avatar.img`，并移除 `source/css/custom.css` 开头隐藏 `.avatar-img` 的规则。

## 当前配图

配图都来自本机 `E:\03_资料\RyiLiora\图像`，只复制了后缀正确的 JPEG 副本，原图未改动：

- `source/images/hero.jpg`：首页大背景，原文件 `47838BC01FEA9515C74ECA5A9827A6CE.png`
- `source/images/cover-welcome.jpg`：欢迎帖封面，原文件 `36A9829C3A85965CFBE8549DE720E25A.png`
- `source/images/cover-hexo-guide.jpg`：Hexo 常用命令封面，原文件 `08323EC8DDB3FD6E766DA5BE920899B5.png`
- `source/images/about-chibi.jpg`：关于页 Q 版插画，原文件 `EACCF7A5595973F924F166965B0E50F8.png`

主题使用 Butterfly 5.7.3；图标和交互脚本由 `hexo-butterfly-extjs` 随站点本地提供，不依赖外部 CDN。

## 发布到公网

改完文章或设置后，双击本目录里的 **`deploy-blog.cmd`**，等窗口显示 `Published` 即可。大约一两分钟后刷新：

<https://ryi.wsq127.top/>

也可以在终端手动运行：

```powershell
cd C:\Users\Test\Documents\deepseek-harness\default-workspace\hexo-blog
$env:Path = 'E:\新建文件夹;E:\02_软件\git\Git\cmd;' + $env:Path
& 'E:\新建文件夹\node.exe' '.\node_modules\hexo\bin\hexo' deploy
```

## 在手机上写文章（Qexo）

手机打开 **<https://qexo-ryi.wsq127.top/login/>**，用 `ryi` 账号登录后就可以新建、编辑、上传图片和发布文章。登录密码只保存在本机工作区的 `qexo-local-access.json`，不要提交到公开仓库。

Qexo 通过 Cloudflare Tunnel `qexo-ryi` 连接到这台电脑上运行的后台服务，再用 `source` 分支的 GitHub Actions 自动生成并发布新域名。保存或删除文章后通常等几十秒到一分钟，再刷新 <https://ryi.wsq127.top/> 就能看到结果。

Qexo 和隧道依赖这台电脑保持开机且不休眠。如果重启后打不开后台，双击工作区上一级目录（`default-workspace`）里的 **`start-qexo.cmd`** 恢复启动；日志在 `qexo-logs/`。

## 部署配置

- 公网网址：<https://ryi.wsq127.top/>
- 自定义域名：`ryi.wsq127.top`（Cloudflare DNS 仅 DNS CNAME 到 `ry12gh.github.io`，GitHub Pages 已强制 HTTPS）
- 自动部署：`source` 分支的 `.github/workflows/deploy.yml` 推送到 `main`
- 手机后台：<https://qexo-ryi.wsq127.top/login/>
- GitHub 仓库：<https://github.com/Ry12gh/Ry12gh.github.io>
- 发布分支：`main`（里面是生成的网页，不要手动改；下次发布会覆盖）
- 源码备份分支：`source`（Hexo 源文件；不含 `node_modules` 和生成的 `public`）
- 博客源文件：本机 `hexo-blog` 目录
- 部署插件：`hexo-deployer-git`
- 认证方式：已添加本机 SSH 公钥 `Hexo Blog Deploy` 到 GitHub
- GitHub Pages 的发布来源：`main` 分支的 `/ (root)`

参考：[Hexo 中文文档](https://hexo.io/zh-cn/docs/) · [一键部署](https://hexo.io/zh-cn/docs/one-command-deployment)
