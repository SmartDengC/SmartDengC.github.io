<script setup>
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'

const props = defineProps({
  theme: { type: String, required: true },
  compact: Boolean,
})
const emit = defineEmits(['close', 'reset-state'])
const url = new URL('https://qa.vdcc.cn:8443/public/qa')
if (props.compact) url.searchParams.set('view', 'compact')
const frame = ref(null)
const attempt = ref(0)
const unavailable = ref(false)
let timeout

function connect() {
  emit('reset-state', null)
  unavailable.value = false
  attempt.value++
  clearTimeout(timeout)
  timeout = setTimeout(() => {
    unavailable.value = true
  }, 15_000)
}

function refresh() {
  frame.value?.contentWindow?.postMessage('qa:refresh', url.origin)
}

function resetConversation() {
  frame.value?.contentWindow?.postMessage('qa:reset', url.origin)
}

function syncTheme() {
  frame.value?.contentWindow?.postMessage({ type: 'qa:theme', theme: props.theme }, url.origin)
}

watch(() => props.theme, syncTheme)

function onMessage(event) {
  if (event.origin !== url.origin || event.source !== frame.value?.contentWindow) return

  if (event.data === 'qa:ready') {
    clearTimeout(timeout)
    unavailable.value = false
    syncTheme()
    if (props.compact) frame.value.contentWindow.postMessage('qa:compact', url.origin)
  } else if (props.compact && event.data?.type === 'qa:reset-state') {
    emit('reset-state', event.data.enabled === true)
  } else if (event.data === 'qa:close') {
    emit('close')
  }
}

onMounted(() => {
  window.addEventListener('message', onMessage)
  connect()
})
onBeforeUnmount(() => {
  window.removeEventListener('message', onMessage)
  clearTimeout(timeout)
})

defineExpose({ refresh, resetConversation })
</script>

<template>
  <iframe v-if="attempt" v-show="!unavailable" :key="attempt" ref="frame"
    class="qa-frame" :src="url.href" title="公开知识库问答"></iframe>
  <p v-if="unavailable" class="qa-error" role="status">
    问答服务暂时无法连接。<button type="button" @click="connect">重试</button>
  </p>
</template>

<style scoped>
.qa-frame { display: block; width: 100%; height: 100%; border: 0; color-scheme: inherit; }
.qa-error { padding: 20px; text-align: center; color: var(--muted); }
.qa-error button { font: inherit; cursor: pointer; color: var(--blue); background: none; border: 0; }
</style>
