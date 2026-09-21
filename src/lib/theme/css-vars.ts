import type { Theme } from './types'

/**
 * Maps a theme object to the CSS custom property names defined by the
 * theme token contract in CLAUDE.md. This is the single place that
 * translates theme data into `--custom-property` names.
 */
export function themeToCssVariables(theme: Theme): Record<string, string> {
  const vars: Record<string, string> = {
    '--font-display': theme.typography.fontDisplay,
    '--font-body': theme.typography.fontBody,
    '--weight-display': theme.typography.weightDisplay,
    '--leading-tight': theme.typography.leadingTight,
    '--leading-normal': theme.typography.leadingNormal,
    '--leading-loose': theme.typography.leadingLoose,
    '--tracking-display': theme.typography.trackingDisplay,
    '--measure': theme.typography.measure,
    '--section-y': theme.space.sectionY,
    '--gutter': theme.space.gutter,
    '--gutter-mobile': theme.space.gutterMobile,
    '--radius': theme.form.radius,
    '--border-width': theme.form.borderWidth,
    '--surface-border-width': theme.form.surfaceBorderWidth,
    '--image-ratio': theme.form.imageRatio,
    '--card-ratio': theme.form.cardRatio,
    '--hero-height': theme.form.heroHeight,
    '--image-filter': theme.form.imageFilter,
    '--image-fit': theme.form.imageFit,
    '--image-inset': theme.form.imageInset,
    '--background': theme.color.background,
    '--background-alt': theme.color.backgroundAlt,
    // A direct alias, not per-theme data — always points at --background-alt,
    // so it can never drift out of sync with the value About uses.
    '--card-background': 'var(--background-alt)',
    '--foreground': theme.color.foreground,
    '--muted': theme.color.muted,
    '--muted-foreground': theme.color.mutedForeground,
    '--accent': theme.color.accent,
    '--accent-foreground': theme.color.accentForeground,
    '--border': theme.color.border,
    '--scrim': theme.color.scrim,
    '--on-media': theme.color.onMedia,
    '--footer-background': theme.color.footerBackground,
    '--footer-foreground': theme.color.footerForeground,
  }

  for (const [step, value] of Object.entries(theme.typography.scale)) {
    vars[`--step-${step}`] = value
  }

  for (const [step, value] of Object.entries(theme.space.scale)) {
    vars[`--space-${step}`] = value
  }

  return vars
}
