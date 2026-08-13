const light = {
  text: '#2a1810',
  background: '#fff6e5',
  surface: '#ffffff',
  tint: '#c2410c',
  accent: '#d4a04c',
  muted: '#7c5a3a',
  border: '#e8d5bc',
  tabIconDefault: '#a3845c',
  tabIconSelected: '#c2410c',
} as const;

export default { light, dark: { ...light } };
