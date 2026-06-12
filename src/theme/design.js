export const colors = {
  background: '#eef7ef',
  surface: '#f9fffa',
  surfaceStrong: '#ffffff',
  text: '#1f1a16',
  muted: '#5f6f63',
  border: '#dbe8dd',
  brand: '#21ba45',
  brandDark: '#178436',
  brandSoft: '#dcf6e2',
  accent: '#159a6c',
  accentSoft: '#e0f5e8',
  danger: '#d64545',
  shadow: '#3b2a1d',
  success: '#0f8a5f',
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
};

export const radius = {
  sm: 10,
  md: 16,
  lg: 22,
  xl: 28,
};

export const shadows = {
  soft: {
    shadowColor: colors.shadow,
    shadowOpacity: 0.08,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 8 },
    elevation: 4,
  },
  medium: {
    shadowColor: colors.shadow,
    shadowOpacity: 0.12,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 10 },
    elevation: 6,
  },
};