import { router } from 'expo-router'
import { useState } from 'react'
import { Pressable, ScrollView, StyleSheet, Text, TextInput } from 'react-native'
import RecentList from '../src/components/RecentList'
import { useTheme } from '../src/theme'

export default function SearchScreen() {
  const theme = useTheme()
  const [city, setCity] = useState('')
  const [error, setError] = useState('')

  function openWeather(name: string) {
    if (name.trim() === '') {
      setError('Please enter a city name.') // no navigation
      return
    }
    setError('')
    router.push(`/weather/${encodeURIComponent(name.trim())}`)
  }

  return (
    <ScrollView
      style={{ backgroundColor: theme.colors.background }}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={[styles.label, { color: theme.colors.text, fontFamily: theme.font, fontSize: theme.fontSize.body }]}>
        City
      </Text>
      <TextInput
        style={[
          styles.input,
          {
            color: theme.colors.text,
            backgroundColor: theme.colors.card,
            borderColor: theme.colors.border,
            fontFamily: theme.font, fontSize: theme.fontSize.body,
          },
        ]}
        placeholder="For example, Almaty"
        placeholderTextColor={theme.colors.muted}
        value={city}
        onChangeText={(text) => {
          setCity(text)
          setError('')
        }}
        returnKeyType="search"
        onSubmitEditing={() => openWeather(city)} // the return key searches too
      />
      {error !== '' && (
        <Text style={{ color: theme.colors.error, fontFamily: theme.font, fontSize: theme.fontSize.body }}>{error}</Text>
      )}

      <Pressable
        onPress={() => openWeather(city)}
        style={({ pressed }) => [
          styles.button,
          { backgroundColor: theme.colors.primary, opacity: pressed ? 0.7 : 1 },
        ]}
      >
        <Text style={[styles.buttonText, { color: theme.colors.onPrimary, fontFamily: theme.font, fontSize: theme.fontSize.body }]}>
          Search
        </Text>
      </Pressable>

      <RecentList onSelect={openWeather} />
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  content: {
    padding: 16,
    gap: 12,
  },
  label: {
    fontWeight: 'bold',
  },
  input: {
    minHeight: 44,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderRadius: 10,
  },
  button: {
    minHeight: 44,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
  },
  buttonText: {
    fontWeight: 'bold',
  },
})
