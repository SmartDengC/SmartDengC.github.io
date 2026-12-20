import { createApp, createSSRApp } from 'vue'
import Page from './pages/HomePage.vue'

const root = document.querySelector('#app')
const create = root.firstElementChild ? createSSRApp : createApp
create(Page).mount(root)
