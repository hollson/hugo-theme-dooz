<div align="center">
<img src="https://raw.githubusercontent.com/hollson/hugo-theme-dooz/master/static/assets/logo-cat-light.png" width="360" alt="Dooz Logo"><br/>
<a href="https://gohugo.io/"><img src="https://img.shields.io/badge/Built%20for-Hugo-ff4088?style=flat-square&logo=hugo&logoColor=white" alt="Hugo"></a>
<a href="https://themes.gohugo.io/themes/hugo-theme-dooz/"><img src="https://img.shields.io/badge/Hugo%20Themes-hugo--theme--dooz-07c160?style=flat-square&logo=hugo&logoColor=white" alt="Hugo Themes"></a>
<a href="https://dooz.mafool.com/"><img src="https://img.shields.io/badge/Demo-dooz.mafool.com-0f766e?style=flat-square&logo=cloudflare&logoColor=white" alt="Live Demo"></a>
<a href="https://commonmark.org/"><img src="https://img.shields.io/badge/Markdown-supported-000000?style=flat-square&logo=markdown&logoColor=white" alt="Markdown"></a>
<a href="https://github.com/hollson/hugo-theme-dooz/tree/master/exampleSite/content/post"><img src="https://img.shields.io/badge/Typography-per%20article-6f42c1?style=flat-square" alt="Typography"></a>
<a href="https://github.com/hollson/hugo-theme-dooz/blob/master/LICENSE"><img src="https://img.shields.io/badge/License-MIT-green?style=flat-square" alt="License"></a>
<br/>
<b>一款注重阅读体验、可自由定制的 Hugo 博客主题</b><br/><br/>
<a href="README.md">English</a> | <a href="README.zh.md">中文</a>
<br/><br/>
</div>

<br/>

Dooz 是一款专注阅读与写作的 [Hugo](https://gohugo.io) 博客主题。提供多套正文排版，可按文章切换；配色、侧栏与页面区块都能替换，可快速打造个性化的专属博客站点。

- **多套正文排版**：按篇切换，技术文档、公众号、随笔、会议记录各有版式，示例站里能直接看到效果。
- **多套配色**：default、purple、navy、green、ocean、beacon、rose、autumn，导航栏一键切换。
- **阅读体验**：站内搜索、目录、代码块工具栏（一键复制、长代码折叠）、侧栏推荐与相关阅读。
- **内容能力**：代码高亮、脚注、任务清单开箱即用，Mermaid 流程图与 KaTeX 公式按需加载。
- **站点基础**：中英双语、桌面/平板/手机自适应、Giscus 或 Waline 评论、RSS 与 SEO 字段。


---

<p align="center">在线预览：<a href="https://dooz.mafool.com/"><b>dooz.mafool.com</b></a> · 示例站点：<a href="https://mafool.com/"><b>mafool.com</b></a></p>


![排版跟着文章走，配色跟着心情走](https://raw.githubusercontent.com/hollson/hugo-theme-dooz/master/images/screenshot.jpg)
<p align="center"><em>排版跟着文章走，配色跟着心情走。</em></p>

<br/>

## 快速体验

**1. 安装 Hugo**：按 [官方文档](https://gohugo.io/installation/) 安装对应平台的 Hugo。

```bash
# 检查版本
$ hugo version
hugo v0.169.0
```

**2. 体验示例站**

> 示例站带有多篇示例文章，覆盖 Markdown 语法与各种正文排版。

```bash
$ git clone --depth 1 https://github.com/hollson/hugo-theme-dooz.git
$ cd hugo-theme-dooz

# 快捷运行（启动示例站，端口 1314）
$ make run

# 手动运行（没有 make 的环境，直接用 hugo 原生命令）
$ cd exampleSite
$ hugo server --themesDir ../.. -p 1314
```

访问 `http://localhost:1314` 即可浏览完整站点。

<br/>

## 快速建站

### 创建站点

从零建一个 Hugo 站点，把示例站的内容复刻过来，命令照抄即可。

```bash
# 新建站点并初始化仓库
$ hugo new site my-blog
$ cd my-blog
$ git init

# 引入 Dooz 主题
$ git submodule add https://github.com/hollson/hugo-theme-dooz themes/hugo-theme-dooz

# 用示例站内容初始化自己的站点（配置、示例文章、Makefile 一次到位）
$ ./themes/hugo-theme-dooz/website_init.sh

# 用 make 启动（端口 1313）
$ make run

# 手动启动
$ hugo server -D
```

访问 `http://localhost:1313`，站点已经是你的了，接下来只需改配置。

### 配置站点

站点配置集中在根目录的 `config.toml`，示例站的每一项都带注释。

```toml
# 站点基本信息
baseURL = "https://your-domain.com/"
title   = "我的博客"

[params]
  author    = "你的名字"                        # 作者名，显示在作者卡与文章署名
  aphorism  = "写代码，也写生活"                 # 作者格言
  city      = "BeiJing"                        # 所在城市，显示在作者卡
  avatar    = "assets/avatar.jpg"              # 头像
  themeName = "default"                        # 配色：default/purple/navy/green/ocean/beacon/rose/autumn
  hero      = "assets/hero.jpg"                # 首页头图，每套配色都有配套图可换
  slogan    = "分享点滴心得，温暖每一段探索之路。"   # 首页副标题
  repo      = "https://github.com/you/repo"    # 导航栏 GitHub 按钮

  # 导航栏的配色/简洁模式切换按钮，默认关闭
  themeSwitcher = true

  # 社交链接：作者卡图标与页脚链接，留空即隐藏
  github = "https://github.com/you"
  authorLinks = [
    { name = "GitHub", url = "https://github.com/you" },
    { name = "RSS",    url = "/index.xml" },
  ]

  # 品牌与页脚
  logo          = "assets/logo.png"      # 导航栏图片 Logo，不填则用 logoText 文字
  logoFooter    = ""                     # 页脚图片 Logo，留空则沿用 logo
  favicon       = "assets/favicon.ico"   # 站点图标
  email         = "you@example.com"      # 联系方式，显示在作者卡
  footerTagline = "写代码，也写生活"        # 页脚标语
  footerGroups  = [
    { title = "技术", items = [ { name = "GitHub", url = "https://github.com/you" } ] },
    { title = "社区", items = [ { name = "Mastodon", url = "https://mastodon.social" } ] },
  ]

  # 首页文案与侧栏组件（featured/recent/categories/tags/archives/toc/related/recommended）
  heroTitle      = "我的博客"
  welcome        = "欢迎来到我的博客！"
  sidebarHome    = ["featured", "categories", "tags"]
  sidebarArticle = ["toc", "related", "categories", "tags"]

  # 评论：Giscus 或 Waline，填上 ID 后自动出现在文章页
  [params.comments]
    provider = "giscus"
    [params.comments.giscus]
      repo       = "you/your-repo"
      repoId     = "R_xxxxxxxx"
      category   = "Comments"
      categoryId = "DIC_xxxxxxxx"
```

分页、SEO、统计（百度 / GA4）、多语言菜单等其余配置同样写在 `config.toml` 注释里；中文和英文的完整样例在 `exampleSite/config-samples/`。

<br/>

## 创建文章

执行下面的命令会按主题模板生成一篇带注释的新文章，填写 front matter 后即可写作：

```bash
$ make new hello.md               # 默认 post 模板
$ make new hello.md kind=guide    # 换 guide 模板（还有 note / design / mood / wxchat）
```

等价于 `hugo new content post/hello.md`（带 `kind=` 时追加 `--kind`），文章统一放在 `content/post/`。

```yaml
---
title: "我的第一篇文章"
date: 2026-01-01T10:00:00+08:00
description: "一句话概括文章内容，用于列表展示与搜索结果。"
categories: ["技术"]              # 一级分类
tags: ["Hugo", "教程"]            # 标签
series: "Hugo 入门"               # 系列，同系列文章互为相关阅读
cover_image: "/post/cover.jpg"    # 列表缩略图，可省略
hero_image: "/assets/blog.jpg"    # 文章头图，可省略
mdTheme: "essay-songyan"          # 本篇正文样式，可省略
pinned: false                     # 置顶
weight: 100                       # 数值越小越靠前
draft: false                      # true 为草稿，不参与发布
---
```

_更多内容，参考 `archetypes/post.md`_

**重要提醒**：侧栏、导航中文章分类仅由 `content/post` 的 section 树决定；`categories` 只决定文章在归档页的归属，且必须等于文章的一级目录名。

<br/>

## 发布上线

站点建好后，如何发布到 GitHub Pages 或个人服务器？可参考 [**Hugo 静态博客搭建与发布指南 →**](https://mafool.com/tags/hugo/)

_GitHub Pages、Vercel 与 Netlify 均可用于托管，免费额度通常可以满足个人博客的需求。_


<br/>

## 问题反馈

使用中遇到问题或有改进建议，欢迎[提交 Issue](https://github.com/hollson/hugo-theme-dooz/issues)；如果这个主题对你有帮助，欢迎点一个 **Star**。

<br/>

## License

本项目采用 [MIT](LICENSE) 协议开源。
