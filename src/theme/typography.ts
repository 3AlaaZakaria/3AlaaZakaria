import { Platform, TextStyle } from 'react-native';

const sans = Platform.select({
  ios: 'System',
  android: 'sans-serif',
  default: 'System',
})!;

export const typography: Record<string, TextStyle> = {
  display: {
    fontFamily: sans,
    fontSize: 32,
    fontWeight: '700',
    letterSpacing: -0.5,
    lineHeight: 38,
  },
  h1: {
    fontFamily: sans,
    fontSize: 24,
    fontWeight: '700',
    letterSpacing: -0.2,
    lineHeight: 30,
  },
  h2: {
    fontFamily: sans,
    fontSize: 18,
    fontWeight: '600',
    lineHeight: 24,
  },
  h3: {
    fontFamily: sans,
    fontSize: 15,
    fontWeight: '600',
    lineHeight: 20,
  },
  body: {
    fontFamily: sans,
    fontSize: 15,
    fontWeight: '400',
    lineHeight: 22,
  },
  bodyStrong: {
    fontFamily: sans,
    fontSize: 15,
    fontWeight: '600',
    lineHeight: 22,
  },
  caption: {
    fontFamily: sans,
    fontSize: 12,
    fontWeight: '500',
    letterSpacing: 0.4,
    lineHeight: 16,
  },
  overline: {
    fontFamily: sans,
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 1.2,
    lineHeight: 14,
    textTransform: 'uppercase',
  },
  metric: {
    fontFamily: sans,
    fontSize: 28,
    fontWeight: '700',
    letterSpacing: -0.5,
    lineHeight: 32,
  },
};
