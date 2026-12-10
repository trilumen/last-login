import { Platform } from 'react-native';

export const ui = 'Inter_400Regular';
export const uiBold = 'Inter_600SemiBold';
export const mono = 'JetBrainsMono_400Regular';
export const monoBold = 'JetBrainsMono_700Bold';
export const serif = Platform.OS === 'web' ? 'Georgia, "Times New Roman", serif' : 'Georgia';
export const comic = Platform.OS === 'web' ? '"Comic Sans MS", "Comic Sans", cursive' : 'Inter_400Regular';
export const impact = Platform.OS === 'web' ? 'Impact, "Arial Black", sans-serif' : 'Inter_600SemiBold';

export const xp = {
  blue: '#0058E6',
  blueDark: '#003CC8',
  task: '#245EDB',
  green: '#3C9B3C',
  desk: '#3A8F3A',
  window: '#ECE9D8',
  inset: '#fff',
  text: '#111',
  muted: '#444',
};
