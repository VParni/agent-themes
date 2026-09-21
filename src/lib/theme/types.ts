export interface ThemeTypeScale {
  '-1': string
  '0': string
  '1': string
  '2': string
  '3': string
  '4': string
  '5': string
}

export interface ThemeSpaceScale {
  1: string
  2: string
  3: string
  4: string
  5: string
  6: string
  7: string
  8: string
}

export interface Theme {
  id: string
  name: string
  /** Google Fonts CSS2 stylesheet URL for this theme's font families. */
  googleFontsUrl: string
  typography: {
    fontDisplay: string
    fontBody: string
    weightDisplay: string
    scale: ThemeTypeScale
    leadingTight: string
    leadingNormal: string
    leadingLoose: string
    trackingDisplay: string
    measure: string
  }
  space: {
    scale: ThemeSpaceScale
    sectionY: string
    gutter: string
    gutterMobile: string
  }
  form: {
    radius: string
    borderWidth: string
    surfaceBorderWidth: string
    imageRatio: string
    cardRatio: string
    heroHeight: string
    imageFilter: string
    imageFit: string
    imageInset: string
  }
  color: {
    background: string
    backgroundAlt: string
    foreground: string
    muted: string
    mutedForeground: string
    accent: string
    accentForeground: string
    border: string
    scrim: string
    onMedia: string
    footerBackground: string
    footerForeground: string
  }
}
