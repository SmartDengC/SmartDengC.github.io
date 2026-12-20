import { createSSRApp } from 'vue'
import { renderToString } from 'vue/server-renderer'
import HomePage from './pages/HomePage.vue'
import ChatPage from './pages/ChatPage.vue'

export const pages = { 'index.html': HomePage, 'chat.html': ChatPage }

export function render(page) {
  return renderToString(createSSRApp(page))
}
