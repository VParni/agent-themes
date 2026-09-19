import { editorialTheme } from './editorial'
import { modernTheme } from './modern'
import { warmTheme } from './warm'

export const themes = {
  editorial: editorialTheme,
  modern: modernTheme,
  warm: warmTheme,
} as const

export type ThemeId = keyof typeof themes

export const defaultThemeId: ThemeId = 'editorial'
