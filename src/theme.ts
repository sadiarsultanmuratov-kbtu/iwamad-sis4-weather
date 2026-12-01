import { Platform, useColorScheme } from 'react-native'

export type Theme = {
  colors: {
    background: string
    card: string
    text: string
    muted: string
    primary: string
    onPrimary: string
    border: string
    error: string
  }
  fontSize: {
    small: number
    body: number
    title: number
    big: number
  }
  font: string
}

const fontSize = { small: 14, body: 16, title: 24, big: 56 }
const font = Platform.select({ ios: 'System', android: 'sans-serif', default: 'system-ui' })

export const lightTheme: Theme = {
  colors: {
    background: '#fff5f5',
    card: '#ffffff',
    text: '#1f1f1f',
    muted: '#4b5563',
    primary: '#b91c1c',
    onPrimary: '#ffffff',
    border: '#e5d4d4',
    error: '#b91c1c',
  },
  fontSize,
  font,
}

export const darkTheme: Theme = {
  colors: {
    background: '#141414',
    card: '#1f1f1f',
    text: '#e5e5e5',
    muted: '#a3a3a3',
    primary: '#f87171',
    onPrimary: '#141414',
    border: '#3a3a3a',
    error: '#fdba74',
  },
  fontSize,
  font,
}

// follows the phone's dark / light setting
export function useTheme(): Theme {
  return useColorScheme() === 'dark' ? darkTheme : lightTheme
}
