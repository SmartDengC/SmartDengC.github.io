# dengcong.com

首页悬浮窗和 `chat.html` 共用 `qa.js` 配置的 SuperMew 访客页面。两处均嵌入 `https://qa.vdcc.cn:8443/public/qa`，请保持主页和问答页在同一站点下。

## 发布到 Cloudflare Pages

1. 按 SuperMew 仓库的 `docs/runbooks/public-qa.md` 配置公开库、HTTPS 和允许嵌入的主页来源，先验证访客问答可用。
2. 将 `index.html`、`chat.html`、`qa.js` 与既有静态资源一起发布到同一目录。若配置了 CSP，允许 frame-src 访问上述问答来源。
3. 在主页测试悬浮窗、跨页追问、深色主题和手机布局。检查浏览器无法保存跨站会话时的新标签页提示。

HTTPS 和后端就绪前请保留当前线上版本。回退时恢复上一版静态站点。
