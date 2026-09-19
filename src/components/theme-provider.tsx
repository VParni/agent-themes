import { useLayoutEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { themeToCssVariables } from '@/lib/theme/css-vars'
import { ThemeContext, type ThemeContextValue } from '@/lib/theme/context'
import { defaultThemeId, themes, type ThemeId } from '@/lib/theme/registry'

const THEME_FONTS_LINK_ID = 'theme-fonts'

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [themeId, setThemeId] = useState<ThemeId>(defaultThemeId)
  const theme = themes[themeId]

  useLayoutEffect(() => {
    const root = document.documentElement
    const vars = themeToCssVariables(theme)

    for (const [property, value] of Object.entries(vars)) {
      root.style.setProperty(property, value)
    }

    root.dataset.theme = themeId
  }, [theme, themeId])

  useLayoutEffect(() => {
    let link = document.getElementById(THEME_FONTS_LINK_ID) as HTMLLinkElement | null

    if (!link) {
      link = document.createElement('link')
      link.id = THEME_FONTS_LINK_ID
      link.rel = 'stylesheet'
      document.head.appendChild(link)
    }

    link.href = theme.googleFontsUrl
  }, [theme.googleFontsUrl])

  const value = useMemo<ThemeContextValue>(
    () => ({ themeId, theme, setThemeId }),
    [themeId, theme],
  )

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}
