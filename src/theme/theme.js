export const theme = {
  background: '#FCFCFC',
  surface: '#F5F3EE',
  primary: '#000000',
  foreground: '#202020',
  accent: '#D3AC32',
  soft: '#D3AC32',
  muted: '#56534E',
  light: '#FFFFFF',
  subtle: '#DED8CA',
  restoration: '#806016',
  font: '"Inter", Arial, sans-serif',
  gutter: 'clamp(20px, 5.6vw, 94px)',
  'section-space': 'clamp(24px, 3.6vw, 56px)',
  'max-width': '1600px',
  radius: '2px',
}

export const themeVariables = Object.fromEntries(
  Object.entries(theme).map(([key, value]) => [`--site-${key}`, value]),
)
