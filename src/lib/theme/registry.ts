import { editorialTheme } from './editorial'

export const themes = {
  editorial: editorialTheme,
} as const

export type ThemeId = keyof typeof themes

export const defaultThemeId: ThemeId = 'editorial'
