import { createContext } from 'react'
import type { ThemeId } from './registry'
import type { Theme } from './types'

export interface ThemeContextValue {
  themeId: ThemeId
  theme: Theme
  setThemeId: (themeId: ThemeId) => void
}

export const ThemeContext = createContext<ThemeContextValue | null>(null)
