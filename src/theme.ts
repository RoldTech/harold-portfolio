import { useCallback, useState } from 'react'

export type Theme = 'light' | 'dark' | 'night'

const KEY = 'theme'
const META: Record<Theme, string> = { light: '#F5F5F5', dark: '#0A0A0A', night: '#000000' }

const read = (): Theme => {
  const t = document.documentElement.getAttribute('data-theme')
  return t === 'light' || t === 'night' ? t : 'dark'
}

export function useTheme() {
  const [theme, setThemeState] = useState<Theme>(read)

  const setTheme = useCallback((t: Theme) => {
    document.documentElement.setAttribute('data-theme', t)
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', META[t])
    try {
      localStorage.setItem(KEY, t)
    } catch {
      /* storage unavailable: theme still applies for this visit */
    }
    setThemeState(t)
  }, [])

  return { theme, setTheme }
}
