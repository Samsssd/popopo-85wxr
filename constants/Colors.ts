const light = {
  text: '#171717',
  background: '#f7f5f2',
  surface: '#ffffff',
  tint: '#ea580c',
  accent: '#fdba74',
  muted: '#737373',
  border: '#e7e5e4',
  tabIconDefault: '#a8a29e',
  tabIconSelected: '#ea580c',
};

export default {
  light,
  // The app is light-only; keep the complete shape so navigation code remains
  // type-safe if a future design enables a dark surface.
  dark: { ...light },
};
