export const colors = {
  primary: '#fc8019',
  secondary: '#686b78',
  success: '#60b246',
  error: '#e23744',
  warning: '#ffb30d',
  info: '#1ba1e2',
  background: '#f8f8f8',
  surface: '#ffffff',
  text: '#000000',
  textSecondary: '#686b78',
  border: '#e2e8f0',
  shadow: 'rgba(0, 0, 0, 0.1)',
  overlay: 'rgba(0, 0, 0, 0.5)',
} as const;

export type ColorName = keyof typeof colors;
