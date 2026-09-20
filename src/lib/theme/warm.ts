import type { Theme } from './types'

export const warmTheme: Theme = {
  id: 'warm',
  name: 'Warm',
  googleFontsUrl:
    'https://fonts.googleapis.com/css2?family=Source+Serif+4:opsz,wght@8..60,300..900&family=Source+Sans+3:wght@300..900&display=swap',
  typography: {
    fontDisplay: "'Source Serif 4', serif",
    fontBody: "'Source Sans 3', sans-serif",
    scale: {
      '-1': '14px',
      '0': '17px',
      '1': '21px',
      '2': '27px',
      '3': '33px',
      '4': '42px',
      '5': '52px',
    },
    leadingTight: '1.25',
    leadingNormal: '1.7',
    leadingLoose: '1.7',
    trackingDisplay: '0em',
    measure: '72ch',
  },
  space: {
    scale: {
      1: '4px',
      2: '8px',
      3: '16px',
      4: '24px',
      5: '36px',
      6: '56px',
      7: '80px',
      8: '120px',
    },
    sectionY: '120px',
    gutter: '36px',
  },
  form: {
    radius: '16px',
    borderWidth: '1px',
    imageRatio: '16 / 10',
    heroHeight: 'min(82svh, 760px)',
    imageFilter: 'none',
    imageFit: 'cover',
  },
  color: {
    background: '#FBF6EF',
    foreground: '#2B221A',
    muted: '#F1E8DC',
    mutedForeground: '#7A6A58',
    accent: '#9C5015',
    accentForeground: '#FFF8F0',
    border: '#E4D8C7',
    scrim: 'rgba(43, 34, 26, 0.82)',
    onMedia: '#FFF8F0',
  },
}
