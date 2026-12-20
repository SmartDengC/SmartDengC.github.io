# dengcong.com

使用 Vue 3 和 Vite 构建。首页和独立问答页各有一个 HTML 入口，构建时预渲染静态内容。两个页面复用同一个 SuperMew 问答组件。访客会话由 SuperMew 管理。

## 本地开发

使用 Node.js 22.12 或更高的 22.x 版本。在仓库根目录运行：

```sh
npm ci
npm run dev
```

执行 `npm run build` 生成 `dist/`，再用 `npm run preview` 检查正式构建。问答线上来源为 `https://qa.vdcc.cn:8443`。浏览器本地预览能否加载问答取决于 SuperMew 的 iframe 来源配置。

## Cloudflare Pages

在绑定 `dengcong.com` 的 Pages 项目中配置 Git 自动部署：

| 设置 | 值 |
| --- | --- |
| Production branch | 承载上线代码的分支，本仓库当前为 `master` |
| Framework preset | Vue |
| Root directory | 留空，使用仓库根目录 |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Build environment | Node.js 22，仓库包含 `.nvmrc` |

Git 集成会自动发布 `dist/`。Cloudflare Pages 会将 `/chat.html` 规范化为 `/chat`。

如果使用 Pages Direct Upload，从 `npm ci` 和 `npm run build` 开始，然后上传整个 `dist/`，或运行：

```sh
npx wrangler pages deploy dist --project-name '<Pages 项目名>'
```

发布后打开首页和 `/chat?theme=dark`，确认浏览器成功加载 `/assets/` 下的构建脚本。若站点配置了 CSP，`frame-src` 需允许 `https://qa.vdcc.cn:8443`。SuperMew 的公开库、HTTPS 和允许嵌入来源由后端配置。
