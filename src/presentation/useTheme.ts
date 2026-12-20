import { useLayoutEffect } from 'react'
import type { Theme } from './types'

const key = 'ai-qa-explained.theme'
export function readTheme(): Theme {
  try {
    return localStorage.getItem(key) === 'light' ? 'light' : 'dark'
  } catch {
    return 'dark'
  }
}

export function useTheme(theme: Theme) {
  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme
    try {
      localStorage.setItem(key, theme)
    } catch {
      // Theme remains available for this session.
    }
  }, [theme])
}
