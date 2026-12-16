const root = document.documentElement
const theme = document.querySelector('#theme')
const language = document.querySelector('#language')
const chatLink = document.querySelector('a[href^="./chat"]')
function applyTheme(value) {
  root.dataset.theme = value
  theme.setAttribute('aria-pressed',String(value==='dark'))
  const url = new URL(chatLink.href)
  url.searchParams.set('theme',value)
  chatLink.href = url.href
}
let stored
try {stored = localStorage.getItem('dc-theme')} catch {}
applyTheme(stored==='dark'?'dark':'light')
theme.onclick = () => {
  applyTheme(root.dataset.theme==='light'?'dark':'light')
  try {localStorage.setItem('dc-theme',root.dataset.theme)} catch {}
}
function syncHash() {
  language.hash = location.hash
}
syncHash()
window.addEventListener('hashchange',syncHash)
const dialog = document.querySelector('dialog')
const frame = dialog.querySelector('iframe')
window.addEventListener('message', event => {
  // Local file previews can have an opaque iframe origin.
  const sameSite = event.origin === location.origin || (location.protocol === 'file:' && event.origin === 'null')
  if (sameSite && event.source === frame.contentWindow && event.data === 'close-chat') {
    dialog.close()
  }
})
document.querySelector('#ask').onclick = () => {
  const url = new URL(chatLink.href)
  url.searchParams.set('embedded','1')
  if (frame.src !== url.href) frame.src = url.href
  dialog.showModal()
}
dialog.onclick = event => {
  if (event.target === dialog) dialog.close()
}
