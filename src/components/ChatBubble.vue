<script setup>
import { nextTick, ref } from 'vue'
import ChatFrame from './ChatFrame.vue'

defineProps({ chatHref: { type: String, required: true } })

const expanded = ref(false)
const opened = ref(false)
const toggle = ref(null)
const closeButton = ref(null)
const chatFrame = ref(null)

async function setExpanded(value) {
  const wasOpened = opened.value
  expanded.value = value
  if (value) opened.value = true
  await nextTick()
  if (value) {
    if (wasOpened) chatFrame.value?.refresh()
    closeButton.value?.focus()
  } else {
    toggle.value?.focus()
  }
}
</script>

<template>
  <button id="qa-toggle" ref="toggle" type="button" aria-controls="qa-panel"
    :aria-expanded="expanded" :aria-label="expanded ? '收起问答' : '打开知识库问答'"
    @click="setExpanded(!expanded)" @keydown.esc="setExpanded(false)">
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M8 19l-5 3V8a5 5 0 0 1 5-5h8a5 5 0 0 1 5 5v6a5 5 0 0 1-5 5z"/><path d="M7 9h10M7 13h6"/></svg>
  </button>
  <section id="qa-panel" aria-label="知识库问答" :hidden="!expanded" @keydown.esc="setExpanded(false)">
    <header>
      <strong>知识库问答</strong>
      <a :href="chatHref">完整页面 ↗</a>
      <button ref="closeButton" type="button" aria-label="收起问答" @click="setExpanded(false)">×</button>
    </header>
    <ChatFrame v-if="opened" ref="chatFrame" @close="setExpanded(false)" />
  </section>
</template>

<style scoped>
#qa-toggle, #qa-panel { position:fixed; right:clamp(12px,3vw,32px); z-index:100; }
#qa-toggle { bottom:calc(18px + env(safe-area-inset-bottom)); width:52px; height:52px; border:0; border-radius:50%; color:var(--on-blue); background:var(--blue); box-shadow:0 5px 20px #0066cc36; cursor:pointer; }
#qa-toggle svg { vertical-align:middle; }
#qa-panel { bottom:calc(82px + env(safe-area-inset-bottom)); width:min(420px,100vw - 24px); height:min(640px,100dvh - 100px - env(safe-area-inset-bottom)); background:var(--bg); border:1px solid var(--line); border-radius:20px; box-shadow:0 12px 48px #0002; overflow:hidden; }
#qa-panel:not([hidden]) { display:grid; grid-template-rows:auto minmax(0,1fr); }
#qa-panel header { display:flex; align-items:center; padding:0 12px 0 18px; border-bottom:1px solid var(--line); font-size:15px; }
#qa-panel a { margin-left:auto; color:var(--blue); font-size:13px; }
#qa-panel header button { background:none; border:none; color:var(--muted); font-size:24px; width:40px; height:48px; cursor:pointer; }
</style>
