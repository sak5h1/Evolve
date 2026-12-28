export const PALETTES = {
  dark: {
    background: '#0d172b',
    surface: '#1d2a3f',
    surfaceRaised: '#334258',
    border: '#2a3950',
    text: '#f3f6fc',
    muted: '#9aa9bd',
    placeholder: '#8391a5',
    input: '#334258',
    selected: '#193747',
    chip: '#29374c',
    separator: '#334258',
  },
  light: {
    background: '#f2f5fa',
    surface: '#ffffff',
    surfaceRaised: '#e8edf5',
    border: '#d9e1ec',
    text: '#16243a',
    muted: '#687a92',
    placeholder: '#8290a3',
    input: '#edf1f7',
    selected: '#e6f7fa',
    chip: '#f0f4f9',
    separator: '#e0e6ef',
  },
} as const;



export type Palette = (typeof PALETTES)[keyof typeof PALETTES];
