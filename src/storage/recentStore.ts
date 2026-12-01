import AsyncStorage from '@react-native-async-storage/async-storage'

export const RECENT_KEY = 'recent-searches'

export async function loadRecent(): Promise<string[]> {
  const text = await AsyncStorage.getItem(RECENT_KEY)
  if (text === null) {
    return [] // first launch
  }
  try {
    const value = JSON.parse(text)
    return Array.isArray(value) ? value : []
  } catch {
    return []
  }
}

export async function saveRecent(list: string[]): Promise<void> {
  await AsyncStorage.setItem(RECENT_KEY, JSON.stringify(list)) // storage keeps strings only
}
