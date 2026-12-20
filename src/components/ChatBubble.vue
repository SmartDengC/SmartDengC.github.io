<script setup>
import { nextTick, ref } from 'vue'
import ChatFrame from './ChatFrame.vue'
import qaIcon from '../assets/qa-icon.svg'

defineProps({
  chatHref: { type: String, required: true },
  theme: { type: String, required: true },
})

const expanded = ref(false)
const opened = ref(false)
const toggle = ref(null)
const closeButton = ref(null)
const canReset = ref(false)
const hasCompactControls = ref(false)
const chatFrame = ref(null)

function syncResetState(enabled) {
  hasCompactControls.value = enabled !== null
  canReset.value = enabled === true
}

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
      <img :src="qaIcon" width="24" height="24" alt="">
      <strong>知识库问答</strong>
      <div class="qa-actions">
        <button v-if="hasCompactControls" class="qa-reset" type="button" :disabled="!canReset"
          @click="chatFrame?.resetConversation()">新对话</button>
        <a :href="chatHref">完整页面 ↗</a>
      </div>
      <button ref="closeButton" class="qa-close" type="button" aria-label="收起问答" @click="setExpanded(false)">×</button>
    </header>
    <ChatFrame v-if="opened" ref="chatFrame" :theme="theme" compact @reset-state="syncResetState" @close="setExpanded(false)" />
  </section>
</template>

<style scoped>
#qa-toggle, #qa-panel {
  --edge: clamp(12px, 3vw, 32px);
  position: fixed;
  right: max(var(--edge), env(safe-area-inset-right));
  z-index: 100;
}
#qa-toggle {
  bottom: calc(16px + env(safe-area-inset-bottom));
  width: 50px;
  height: 50px;
  border: 0;
  border-radius: 14px;
  color: var(--on-blue);
  background: var(--blue);
  cursor: pointer;
}
#qa-toggle:hover { background: var(--blue-hover); }
#qa-toggle svg { vertical-align: middle; }
#qa-panel {
  bottom: calc(78px + env(safe-area-inset-bottom));
  width: min(450px, 100vw - 2 * var(--edge) - env(safe-area-inset-right));
  height: min(660px, 100dvh - 94px - env(safe-area-inset-bottom));
  background: var(--bg);
  border: 1px solid var(--line);
  border-radius: 12px;
  box-shadow: 0 12px 32px rgb(0 0 0 / 5%);
  overflow: hidden;
}
#qa-panel:not([hidden]) { display: grid; grid-template-rows: auto minmax(0, 1fr); }
#qa-panel header {
  display: flex;
  align-items: center;
  gap: .45rem;
  min-height: 48px;
  padding-inline: .65rem .2rem;
  border-bottom: 1px solid var(--line);
  font-size: .87rem;
}
#qa-panel header img { flex: none; }
#qa-panel header strong { white-space: nowrap; }
.qa-actions { display: flex; align-items: center; margin-inline-start: auto; white-space: nowrap; }
.qa-actions a, .qa-reset {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  padding-inline: .35rem;
  border: 0;
  background: none;
  color: var(--blue);
  font: inherit;
  font-size: .75rem;
  text-decoration: none;
}
.qa-actions a:hover, .qa-reset:hover:not(:disabled) { text-decoration: underline; }
.qa-reset { cursor: pointer; }
.qa-reset:disabled { opacity: .48; cursor: default; }
.qa-close {
  background: none;
  border: 0;
  color: var(--muted);
  font-size: 1.35rem;
  flex: 0 0 44px;
  height: 44px;
  cursor: pointer;
}
@media (max-width: 360px) {
  #qa-panel header { gap: .3rem; }
  #qa-panel header img { width: 20px; height: 20px; }
}
</style>
