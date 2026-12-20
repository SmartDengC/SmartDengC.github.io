<script setup>
import { computed } from 'vue'
import ChatBubble from '../components/ChatBubble.vue'
import { useTheme } from '../theme'

const { theme, toggleTheme } = useTheme()
const chatHref = computed(() => `./chat.html?theme=${theme.value}`)
const year = new Date().getFullYear()
</script>

<template>
  <header class="site-header">
    <div class="container header-inner">
      <a class="brand" href="/" aria-label="返回 Deng Cong 首页">
        <span class="brand-mark" aria-hidden="true">DC</span>
        <span class="brand-name">dengcong.com</span>
      </a>
      <nav class="header-links" aria-label="页面导航">
        <a href="#sites">内容站点</a>
        <a href="#apps">应用系统</a>
        <a id="chatLink" :href="chatHref">问答</a>
        <a class="github-link" href="https://github.com/SmartDengC/SmartDengC.github.io" target="_blank" rel="noopener noreferrer" aria-label="在新标签页打开 GitHub 仓库" title="GitHub 仓库">
          <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8Z"/></svg>
        </a>
        <button class="theme-button" id="themeToggle" type="button" :aria-label="theme === 'dark' ? '切换浅色模式' : '切换深色模式'" @click="toggleTheme" title="切换明暗模式">
          <svg class="moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.5 14.4A8.5 8.5 0 0 1 9.6 3.5 8.5 8.5 0 1 0 20.5 14.4Z"/></svg>
          <svg class="sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/></svg>
        </button>
      </nav>
    </div>
  </header>

  <main class="container">
    <section class="hero" aria-labelledby="hero-title">
      <div class="hero-copy">
        <span class="hero-label">HELLO, I'M DENG CONG</span>
        <h1 id="hero-title"><span>把想法，</span><span class="second-line">慢慢变成作品。</span></h1>
        <p class="hero-description">写代码，也记录思考与生活。这里是我的个人空间，也是各个站点的统一入口。</p>
        <div class="hero-actions">
          <a class="primary-button" href="#sites">探索我的站点 <span aria-hidden="true">↓</span></a>
          <a class="text-link" href="#apps">应用系统 <span aria-hidden="true">↗</span></a>
        </div>
      </div>
      <div class="hero-visual" aria-hidden="true">
        <div class="visual-top">
          <span class="visual-top-left"><i class="visual-status"></i> DENGCONG.COM</span>
          <span class="visual-number">EST. 2026</span>
        </div>
        <img src="../../assets/sunrise-trail.webp" width="1080" height="720" alt="">
      </div>
    </section>

    <section class="section" id="sites" aria-labelledby="sites-title">
      <div class="section-top">
        <div><span class="section-overline">01 / EXPLORE</span><h2 id="sites-title">内容站点</h2></div>
        <p class="section-note">记录技术、研究和生活。</p>
      </div>
      <div class="cards">
        <a class="site-card" href="https://k.dio.qzz.io/" target="_blank" rel="noopener noreferrer" aria-label="技术知识库，在新标签页打开">
          <div class="card-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m8 8-4 4 4 4m8-8 4 4-4 4M14 5l-4 14"/></svg></div>
          <h3>技术知识库</h3>
          <p>Java、算法与工程实践，沉淀技术和解决问题的经验。</p>
          <div class="card-bottom"><span>k.dio.qzz.io</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 19 19 5M8 5h11v11"/></svg></div>
        </a>
        <a class="site-card" href="https://s.dio.qzz.io/" target="_blank" rel="noopener noreferrer" aria-label="研究手记，在新标签页打开">
          <div class="card-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 19h18M5 15l5-5 4 3 5-8"/><circle cx="5" cy="15" r="1"/><circle cx="19" cy="5" r="1"/></svg></div>
          <h3>研究手记</h3>
          <p>金融市场、房产和信息研究，整理观察与思考。</p>
          <div class="card-bottom"><span>s.dio.qzz.io</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 19 19 5M8 5h11v11"/></svg></div>
        </a>
        <a class="site-card" href="https://i.dio.qzz.io/" target="_blank" rel="noopener noreferrer" aria-label="生活记录，在新标签页打开">
          <div class="card-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5V5.5A2.5 2.5 0 0 1 6.5 3H20v17H6.5A2.5 2.5 0 0 0 4 22m0-2.5A2.5 2.5 0 0 1 6.5 17H20M9 8h6m-6 4h4"/></svg></div>
          <h3>生活记录</h3>
          <p>阅读、跑步与日常，收藏生活中值得记住的片段。</p>
          <div class="card-bottom"><span>i.dio.qzz.io</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 19 19 5M8 5h11v11"/></svg></div>
        </a>
      </div>
    </section>

    <section class="section apps-section" id="apps" aria-labelledby="apps-title">
      <div class="section-top">
        <div><span class="section-overline">02 / APPLICATIONS</span><h2 id="apps-title">独立应用</h2></div>
        <p class="section-note">单独部署的 Web 服务。</p>
      </div>
      <div class="app-panel">
        <div class="app-info">
          <div class="app-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18m-10 6h6m-3-3 3 3-3 3"/></svg></div>
          <div>
            <h3 class="app-title">市场研究终端</h3>
            <p class="app-description">复盘决策，积累可验证的市场经验</p>
            <p class="app-address">
              132.232.242.223:8090/login · HTTP ·
              <a href="https://github.com/SmartDengC/stock-exchange-reviews" target="_blank" rel="noopener noreferrer" style="color:inherit;text-decoration:underline">前端 GitHub</a> ·
              <a href="https://github.com/SmartDengC/trading-cloud" target="_blank" rel="noopener noreferrer" style="color:inherit;text-decoration:underline">后端 GitHub</a>
            </p>
          </div>
        </div>
        <a class="app-button" href="http://132.232.242.223:8090/login" target="_blank" rel="noopener noreferrer" aria-label="进入市场研究终端登录页面（新标签页，HTTP）">进入应用 <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 19 19 5M8 5h11v11"/></svg></a>
      </div>
      <div class="app-panel">
        <div class="app-info">
          <div class="app-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14a8 3 0 0 0 16 0V5M4 12a8 3 0 0 0 16 0"/></svg></div>
          <div>
            <h3 class="app-title">RAG 知识库</h3>
            <p class="app-description">用于构建检索增强生成（RAG）知识库。</p>
            <p class="app-address">132.232.242.223:8010 · HTTP · <a href="https://gitee.com/jet5devil/SuperMew" target="_blank" rel="noopener noreferrer" style="color:inherit;text-decoration:underline">Gitee</a></p>
          </div>
        </div>
        <a class="app-button" href="http://132.232.242.223:8010/" target="_blank" rel="noopener noreferrer" aria-label="进入 RAG 知识库（新标签页，HTTP）">进入知识库 <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 19 19 5M8 5h11v11"/></svg></a>
      </div>
      <div class="app-panel">
        <div class="app-info">
          <div class="app-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M12 2v4m0 12v4M2 12h4m12 0h4m-3.5-6.5-2.8 2.8M9.3 14.7l-2.8 2.8m11 0-2.8-2.8M9.3 9.3 6.5 6.5"/></svg></div>
          <div>
            <h3 class="app-title">个人认知系统</h3>
            <p class="app-description">个人知识管理与思维整理系统，构建第二大脑。</p>
            <p class="app-address">ai.vdcc.cn:8443 · HTTPS · <a href="https://github.com/SmartDengC/dengcong-os" target="_blank" rel="noopener noreferrer" style="color:inherit;text-decoration:underline">GitHub</a></p>
          </div>
        </div>
        <a class="app-button" href="https://ai.vdcc.cn:8443/" target="_blank" rel="noopener noreferrer" aria-label="进入个人认知系统（新标签页，HTTPS）">进入系统 <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 19 19 5M8 5h11v11"/></svg></a>
      </div>
      <div class="app-panel">
        <div class="app-info">
          <div class="app-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 4v16h18M6 15l5-5 4 3 6-7"/></svg></div>
          <div>
            <h3 class="app-title">FreqtradeUI</h3>
            <p class="app-description" lang="en">This page allows you to control your trading bot.</p>
            <p class="app-address">127.0.0.1:8080 · HTTP · <a href="https://www.freqtrade.io/en/latest/" target="_blank" rel="noopener noreferrer" style="color:inherit;text-decoration:underline">说明文档</a></p>
          </div>
        </div>
        <a class="app-button" href="http://127.0.0.1:8080/" target="_blank" rel="noopener noreferrer" aria-label="进入 FreqtradeUI（新标签页，本地）">进入应用 <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 19 19 5M8 5h11v11"/></svg></a>
      </div>
    </section>

  </main>

  <footer class="container footer"><span>© {{ year }} <strong>Deng Cong</strong>. All rights reserved.</span><span>Keep learning. Keep building.</span></footer>
  <ChatBubble :chat-href="chatHref" :theme="theme" />
</template>

<style>
:root {
  --bg: #ffffff;
  --surface: #f5f5f7;
  --surface-raised: #ffffff;
  --ink: #1d1d1f;
  --muted: #62636b;
  --subtle: #6c6e76;
  --line: #e8e8ed;
  --blue: #0066cc;
  --blue-hover: #0077ed;
  --nav-bg: rgba(255,255,255,.82);
  --on-blue: #fff;
  color-scheme: light;
}
html[data-theme="dark"] {
  --bg: #08080a;
  --surface: #1b1b1e;
  --surface-raised: #29292d;
  --ink: #f5f5f7;
  --muted: #b4b4bc;
  --subtle: #999ba5;
  --line: #2c2c30;
  --blue: #2997ff;
  --blue-hover: #64b5ff;
  --nav-bg: rgba(8,8,10,.82);
  --on-blue: #08080a;
  color-scheme: dark;
}
* { box-sizing: border-box; }
html { scroll-behavior: smooth; }
body { margin: 0; background: var(--bg); color: var(--ink); font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", "Helvetica Neue", "PingFang SC", "Microsoft YaHei", sans-serif; -webkit-font-smoothing: antialiased; transition: background-color .2s ease,color .2s ease; }
a { text-decoration: none; color: inherit; }
button { font: inherit; }
button, a { -webkit-tap-highlight-color: transparent; }
:focus-visible { outline: 2px solid var(--blue); outline-offset: 4px; }
.container { width: min(1056px, calc(100% - 64px)); margin-inline: auto; }
.site-header { position: sticky; z-index: 20; top: 0; background: var(--nav-bg); border-bottom: 1px solid var(--line); -webkit-backdrop-filter: saturate(180%) blur(18px); backdrop-filter: saturate(180%) blur(18px); }
.header-inner { height: 61px; display: flex; align-items: center; justify-content: space-between; gap: 22px; }
.brand { display: inline-flex; align-items: center; gap: 12px; white-space: nowrap; }
.brand-mark { width: 35px; height: 35px; display: grid; place-items: center; color: var(--bg); background: var(--ink); border-radius: 11px; font-size: 13.5px; font-weight: 800; letter-spacing: -.075em; line-height: 1; }
.brand-name { font-size: 14px; font-weight: 650; letter-spacing: -.035em; }
.header-links { display: flex; align-items: center; gap: 26px; }
.header-links a { font-size: 13px; font-weight: 500; color: var(--muted); transition: color .18s; padding:10px 0; white-space: nowrap; }
.header-links a:hover { color: var(--blue); }
.header-links .github-link, .theme-button { width: 32px; height: 32px; padding: 0; display: grid; place-items: center; color: var(--ink); border: 0; border-radius: 50%; background: transparent; cursor: pointer; transition: background-color .15s; }
.header-links .github-link:hover, .theme-button:hover { background: var(--surface); }
.github-link svg, .theme-button svg { width: 17px; height: 17px; }
.github-link path { fill: var(--ink); }
.theme-button .sun { display: none; }
html[data-theme="dark"] .theme-button .moon { display: none; }
html[data-theme="dark"] .theme-button .sun { display: block; }
.hero { padding: 68px 0 66px; display:grid; grid-template-columns:minmax(0,1.48fr) minmax(310px, .95fr); gap:32px; align-items:center; }
.hero-copy { min-width:0; }
.hero-visual {
  width: 100%; max-width: 410px; aspect-ratio: 1.2; min-height: 304px;
  display: grid; grid-template-rows: auto minmax(0, 1fr); place-self: center;
  overflow: hidden; border-radius: 32px; border: 1px solid var(--line);
  background: var(--bg); box-shadow: 0 12px 30px rgba(29,57,101,.055);
}
.visual-top {
  display: flex; justify-content: space-between; align-items: center; gap: 10px;
  padding: 24px 30px; color: var(--muted); font-size: 10px; font-weight: 630; letter-spacing: .125em;
}
.visual-top-left { display: inline-flex; align-items: center; gap: 8px; }
.visual-status { width: 7px; height: 7px; border-radius: 50%; background: var(--blue); box-shadow: 0 0 0 3px rgba(0,113,227,.09); }
.visual-number { font-family: ui-monospace,SFMono-Regular,Menlo,monospace; }
.hero-visual img { display: block; width: 100%; height: 100%; min-width: 0; object-fit: cover; }
html[data-theme="dark"] .hero-visual { background: var(--surface); box-shadow: 0 12px 30px rgba(0,0,0,.16); }
html[data-theme="dark"] .hero-visual img { filter: brightness(.84); }

.hero-label { display: inline-flex; align-items: center; gap: 10px; color: var(--subtle); text-transform: uppercase; letter-spacing: .18em; font-size: 11px; font-weight: 680; }
.hero-label::before { content: ''; display: block; width: 21px; height: 1px; background: var(--subtle); }
.hero h1 { margin: 20px 0; font-size: clamp(44px, 6vw, 74px); font-weight: 700; line-height: 1.19; letter-spacing: -.035em; }
.hero h1 span { display: block; }
.hero-description { max-width: 32em; margin: 0; font-size: 17px; line-height: 1.72; text-wrap: balance; color: var(--muted); }
.hero-actions { display: flex; align-items: center; gap: 26px; margin-top: 28px; }
.primary-button, .app-button, .text-link {
  display: inline-flex; align-items: center; justify-content: center; gap: 8px;
  min-height: 44px; font-size: 14px; font-weight: 550;
}
.primary-button, .app-button {
  padding: 10px 22px; background: var(--blue); color: var(--on-blue); border-radius: 999px;
  transition: background-color .18s ease;
}
.primary-button:hover, .app-button:hover { background: var(--blue-hover); }
.text-link { color: var(--blue); }
.text-link:hover { text-decoration: underline; }
.section { scroll-margin-top: 84px; }
.section-top { margin-bottom: 20px; display: flex; justify-content: space-between; align-items: end; gap: 24px; }
.section-overline { display: block; margin-bottom: 8px; font-size: 12px; color: var(--subtle); font-weight: 600; letter-spacing: .11em; }
.section h2 { font-size: clamp(26px, 3.1vw, 35px); letter-spacing: -.025em; margin: 0; font-weight: 700; line-height: 1.2; }
.section-note { margin: 0 0 4px; font-size: 13px; color: var(--muted); }
.cards { display: grid; grid-template-columns: repeat(3,minmax(0,1fr)); gap: 18px; }
.site-card { display: flex; flex-direction: column; min-width: 0; min-height: 234px; padding: 25px 26px 23px; background: var(--surface); border-radius: 24px; border:1px solid transparent; transition: transform .22s ease,box-shadow .22s ease,border-color .22s ease; }
.card-icon { display: grid; place-items: center; width: 44px; height: 44px; border-radius: 14px; background: var(--surface-raised); color: var(--blue); box-shadow: 0 2px 6px rgba(0,0,0,.04); }
.card-icon svg { width: 23px; height: 23px; }
.site-card h3 { margin: 18px 0 7px; font-size: 21px; font-weight: 650; letter-spacing: -.02em; }
.site-card p { max-width: 14em; margin: 0 0 20px; color: var(--muted); font-size: 14px; line-height: 1.65; text-wrap: pretty; }
.card-bottom { display: flex; justify-content: space-between; align-items: center; gap: 8px; margin-top: auto; color: var(--blue); font-size: 13px; font-weight: 550; }
.card-bottom span:first-child { overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
.card-bottom svg { flex: 0 0 auto; width: 16px; height: 16px; }
.apps-section { margin-top: 58px; }
.app-panel { display: flex; align-items: center; justify-content: space-between; gap: 28px; min-height: 139px; padding: 24px 28px; border-radius: 22px; border: 1px solid var(--line); background: var(--bg); transition: border-color .2s ease; }
.app-panel + .app-panel { margin-top: 12px; }
.app-info { display: flex; align-items: center; gap: 23px; min-width: 0; }
.app-icon { width: 55px; height: 55px; border-radius: 16px; flex: 0 0 55px; display: grid; place-items: center; background: var(--surface); color: var(--blue); }
.app-icon svg { width: 29px; height: 29px; }
.app-title { margin: 0 0 8px; font-size: 22px; line-height: 1.3; font-weight: 650; letter-spacing: -.02em; }
.app-description { margin: 0 0 8px; color: var(--muted); font-size: 14px; line-height: 1.65; }
.app-address { margin: 0; color: var(--subtle); font: 12px/1.6 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace; overflow-wrap: anywhere; }
.app-address a { white-space: nowrap; text-underline-offset: 3px; }
.app-button { flex: 0 0 auto; }
.app-button svg { width: 15px; height: 15px; }

.footer { margin-top: 49px; padding: 22px 0 35px; border-top: 1px solid var(--line); display: flex; align-items: center; justify-content: space-between; gap: 12px; color: var(--subtle); font-size: 12px; letter-spacing: .01em; }
.footer strong { color: var(--muted); font-weight: 600; }
@media(max-width: 900px) {
  .hero { gap:24px; grid-template-columns:minmax(0,1fr) minmax(250px,.73fr); }
  .hero h1 { font-size:clamp(43px,5.5vw,64px); }
  .hero-visual { min-height: 274px; border-radius: 28px; }
  .visual-top { padding: 20px 18px; letter-spacing: .08em; }
}
@media(max-width: 800px) {
  .hero { padding: 55px 0 50px; }
  .cards { gap: 12px; }
  .site-card { padding: 21px 20px 20px; min-height: 231px; }
  .site-card h3 { font-size: 19px; }
  .app-panel { padding: 27px; }
}
@media(max-width: 660px) {
  .container { width: calc(100% - 38px); }
  .hero { display:block; }
  .hero-visual { display:none; }
  .header-inner { height: 58px; gap: 10px; }
  .brand { min-width: 0; }
  .brand-mark { width: 34px; height: 34px; flex-shrink: 0; }
  .brand-name { font-size: 12px; overflow: hidden; text-overflow: ellipsis; }
  .header-links { gap: 6px; flex-shrink: 0; }
  .header-links a { font-size: 11px; }
  .hero { padding: 42px 0 41px; }
  .hero h1 { margin: 21px 0 17px; font-size: clamp(36px,10.6vw,54px); }
  .hero-description { font-size: 15px; line-height: 1.75; }
  .hero-actions { gap: 18px; margin-top: 24px; }
  .section-top { margin-bottom: 18px; }
  .section-note { display: none; }
  .cards { grid-template-columns: 1fr; gap: 12px; }
  .site-card { min-height: 158px; padding: 19px 21px; }
  .site-card h3 { margin: 11px 0 5px; }
  .site-card p { margin-bottom: 14px; max-width: min(18em, 100% - 24px); }

  .card-icon { width: 39px; height: 39px; border-radius: 13px; }
  .card-icon svg { width: 20px; height: 20px; }
  .apps-section { margin-top: 38px; }
  .app-panel { align-items: stretch; flex-direction: column; gap: 17px; padding: 22px; }
  .app-icon { width: 45px; height: 45px; flex-basis: 45px; border-radius: 14px; }
  .app-icon svg { width: 23px; height: 23px; }
  .app-info { align-items: start; gap: 15px; }
  .app-title { font-size: 20px; }
  .app-button { align-self: start; }
  .footer { margin-top: 36px; flex-wrap: wrap; line-height: 1.7; }
}
@media(max-width:360px) {
  .container { width:calc(100% - 30px); }
  .header-links a { font-size:10px; }
  .brand { gap:8px; }
  .hero-actions { gap:14px; }
}
@media (hover:hover) {
  .app-panel:hover { border-color: color-mix(in srgb, var(--blue) 26%, var(--line)); }
  .site-card:hover { border-color: var(--line); box-shadow: 0 6px 18px rgba(20,40,70,.06); }
}
@media (hover:hover) and (prefers-reduced-motion:no-preference) {
  .site-card:hover { transform: translateY(-2px); }
}
@media(prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  *,*::before,*::after { transition-duration: .01ms !important; animation-duration: .01ms !important; }
}
</style>
