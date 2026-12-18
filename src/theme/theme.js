export const theme = {
  background: '#F8F7F2',
  surface: '#F2F0E9',
  sage: '#E7EDE7',
  beige: '#EAE2D8',
  blue: '#E5EAF0',
  primary: '#233E35',
  foreground: '#242824',
  accent: '#A88968',
  soft: '#A9BBAA',
  grey: '#88877F',
  muted: '#67675F',
  light: '#F8F7F2',
  subtle: '#DEDCD3',
  restoration: '#684F35',
  'font-display': '"DM Sans", system-ui, sans-serif',
  'font-body': '"Plus Jakarta Sans", system-ui, sans-serif',
  gutter: 'clamp(20px, 5.6vw, 94px)',
  'section-space': 'clamp(24px, 3.6vw, 56px)',
  'max-width': '1600px',
  radius: '2px',
}

export const themeVariables = Object.fromEntries(
  Object.entries(theme).map(([key, value]) => [`--site-${key}`, value]),
)
