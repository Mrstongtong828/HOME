# 花海.tom

深海赛博风个人博客，使用 Astro 静态生成，适合部署到 Vercel。

## 本地运行

```bash
npm install
npm run dev
```

## Vercel 一键部署

项目推送到 GitHub 后，把下面按钮里的 `YOUR_GITHUB_REPO_URL` 换成你的仓库地址：

```md
[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=YOUR_GITHUB_REPO_URL)
```

Vercel 会自动识别 Astro，构建命令使用 `npm run build`，输出目录为 `dist`。

## Obsidian 发布约定

建议只把准备公开的文章放进专门发布夹，再同步到站点内容源，避免误公开私人笔记。第一版内容入口在 `src/content/site.mjs`，后续可以扩展为 Markdown 内容集合。
