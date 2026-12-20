import { onMounted, ref, watch } from 'vue'

const isTheme = value => value === 'light' || value === 'dark'

export function useTheme({ fromQuery = false } = {}) {
  const theme = ref('light')

  onMounted(() => {
    const requested = fromQuery ? new URLSearchParams(location.search).get('theme') : null
    let saved
    try {
      saved = localStorage.getItem('dc-theme')
    } catch {
      // Storage can be unavailable in a restricted browser.
    }
    theme.value = isTheme(requested) ? requested
      : isTheme(saved) ? saved
      : matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
    document.documentElement.dataset.theme = theme.value
  })

  watch(theme, value => {
    document.documentElement.dataset.theme = value
  })

  function toggleTheme() {
    theme.value = theme.value === 'dark' ? 'light' : 'dark'
    try {
      localStorage.setItem('dc-theme', theme.value)
    } catch {
      // Keep the selected theme for the current page.
    }
  }

  return { theme, toggleTheme }
}
