<script setup>
import ChatFrame from '../components/ChatFrame.vue'
import qaIcon from '../assets/qa-icon.svg'
import { useTheme } from '../theme'

const { theme } = useTheme({ fromQuery: true })
</script>

<template>
  <header>
    <div class="qa-brand">
      <img :src="qaIcon" width="30" height="30" alt="">
      <h1>知识库问答</h1>
    </div>
    <a href="./index.html">返回首页</a>
  </header>
  <main>
    <ChatFrame :theme="theme" />
  </main>
</template>

<style>
:root {
  --bg: #fff; --surface: #f5f5f7; --ink: #1d1d1f; --muted: #62636b;
  --line: #e8e8ed; --blue: #0066cc; --blue-hover: #0077ed;
  color-scheme: light;
}
:root[data-theme="dark"] {
  --bg: #08080a; --surface: #1b1b1e; --ink: #f5f5f7; --muted: #b4b4bc;
  --line: #2c2c30; --blue: #2997ff; --blue-hover: #64b5ff;
  color-scheme: dark;
}
* { box-sizing: border-box; }
body {
  margin: 0;
  height: 100vh;
  height: 100dvh;

  background: var(--bg);
  color: var(--ink);
  font-family: -apple-system, BlinkMacSystemFont, "Helvetica Neue", "PingFang SC", "Microsoft YaHei", sans-serif;
  -webkit-font-smoothing: antialiased;
}
header {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0 16px;
  min-height: 62px;
  padding: 8px clamp(16px, 4vw, 40px);
  border-bottom: 1px solid var(--line);
}
.qa-brand { display: flex; align-items: center; gap: 10px; }
.qa-brand img { flex: none; }
h1 { margin: 0; font-size: 17px; font-weight: 650; letter-spacing: -.02em; }
a { display: inline-flex; align-items: center; min-height: 44px; color: var(--blue); font-size: 14px; font-weight: 500; text-decoration: none; }
a:hover { text-decoration: underline; }
a:focus-visible { outline: 2px solid var(--blue); outline-offset: 4px; }
main { min-width: 0; min-height: 0; }
#app { display: grid; height: 100%; grid-template-rows: auto minmax(0, 1fr); }
</style>
