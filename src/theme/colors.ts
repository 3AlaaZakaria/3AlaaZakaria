// Oracle Redwood-inspired palette.
// Redwood emphasizes warm neutrals, a signature deep red, and calm data-viz blues.
export const colors = {
  brand: {
    redwood: '#C74634',
    redwoodDark: '#A23528',
    redwoodSoft: '#F2D9D4',
  },
  neutral: {
    canvas: '#F4F1ED',
    surface: '#FFFFFF',
    surfaceAlt: '#FAF8F5',
    border: '#E5E0D8',
    divider: '#EFEAE2',
    ink: '#1B1B1B',
    inkMuted: '#5C5C5C',
    inkSubtle: '#8A8A8A',
  },
  accent: {
    navy: '#1A3A5C',
    teal: '#2E7D8A',
    sand: '#D9B26A',
    sage: '#6B8E5A',
    plum: '#7A4E7E',
  },
  semantic: {
    success: '#2F7D32',
    successSoft: '#E1F0E2',
    warning: '#B6791E',
    warningSoft: '#FBEFD6',
    danger: '#B3261E',
    dangerSoft: '#F9DEDC',
    info: '#1A6FAE',
    infoSoft: '#DDECF7',
  },
  // Ordered palette for chart categories.
  chart: [
    '#C74634',
    '#1A3A5C',
    '#2E7D8A',
    '#D9B26A',
    '#6B8E5A',
    '#7A4E7E',
    '#B6791E',
    '#5C5C5C',
  ],
} as const;

export type AppColors = typeof colors;
