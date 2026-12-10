import { Link, Stack, useLocalSearchParams } from 'expo-router'
import { useEffect } from 'react'
import { ActivityIndicator, Pressable, RefreshControl, ScrollView, StyleSheet, Text, View } from 'react-native'
import { useCityWeather } from '../../src/api/useWeather'
import { describeWeather } from '../../src/lib/describeWeather'
import { useRecentSearches } from '../../src/storage/RecentSearchesContext'
import { useTheme } from '../../src/theme'

export default function WeatherScreen() {
  const theme = useTheme()
  const { city } = useLocalSearchParams<{ city: string }>()
  const name = city ?? ''
  const { data, isPending, isError, error, refetch, isRefetching } = useCityWeather(name)
  const { add } = useRecentSearches()

  // only a city that was found is saved, under the name Open-Meteo gives it
  useEffect(() => {
    if (data) add(data.city.name)
  }, [data])

  const textStyle = { color: theme.colors.text, fontFamily: theme.font, fontSize: theme.fontSize.body }

  if (isPending) {
    return (
      <View style={[styles.center, { backgroundColor: theme.colors.background }]}>
        <Stack.Screen options={{ title: name }} />
        <ActivityIndicator size="large" color={theme.colors.primary} />
        <Text style={textStyle}>Loading weather</Text>
      </View>
    )
  }

  if (isError && error.message === 'City not found') {
    return (
      <View style={[styles.center, { backgroundColor: theme.colors.background }]}>
        <Stack.Screen options={{ title: 'City not found' }} />
        <Text style={[styles.title, { color: theme.colors.error, fontFamily: theme.font, fontSize: theme.fontSize.title }]}>
          City not found
        </Text>
        <Text style={textStyle}>We could not find "{name}".</Text>
        <Link href="/" style={[styles.link, { color: theme.colors.primary, fontFamily: theme.font, fontSize: theme.fontSize.body }]}>
          Back to search
        </Link>
      </View>
    )
  }

  if (isError) {
    return (
      <View style={[styles.center, { backgroundColor: theme.colors.background }]}>
        <Stack.Screen options={{ title: name }} />
        <Text style={[styles.title, { color: theme.colors.error, fontFamily: theme.font, fontSize: theme.fontSize.title }]}>
          Could not load the weather
        </Text>
        <Text style={{ color: theme.colors.muted, fontFamily: theme.font, fontSize: theme.fontSize.small }}>{error.message}</Text>
        <Pressable
          onPress={() => refetch()}
          style={({ pressed }) => [
            styles.button,
            { backgroundColor: theme.colors.primary, opacity: pressed ? 0.7 : 1 },
          ]}
        >
          <Text style={{ color: theme.colors.onPrimary, fontFamily: theme.font, fontSize: theme.fontSize.body, fontWeight: 'bold' }}>
            Retry
          </Text>
        </Pressable>
      </View>
    )
  }

  return (
    <ScrollView
      style={{ backgroundColor: theme.colors.background }}
      contentContainerStyle={styles.content}
      refreshControl={
        <RefreshControl refreshing={isRefetching} onRefresh={() => { refetch() }} tintColor={theme.colors.primary} />
      }
    >
      <Stack.Screen options={{ title: data.city.name }} />
      <Text style={{ color: theme.colors.muted, fontFamily: theme.font, fontSize: theme.fontSize.body }}>{data.city.country}</Text>
      <Text style={{ color: theme.colors.primary, fontFamily: theme.font, fontSize: theme.fontSize.big, fontWeight: 'bold' }}>
        {Math.round(data.weather.temperature)} °C
      </Text>
      <Text style={[styles.title, { color: theme.colors.text, fontFamily: theme.font, fontSize: theme.fontSize.title }]}>
        {describeWeather(data.weather.weatherCode)}
      </Text>
      <Text style={textStyle}>Humidity: {data.weather.humidity} %</Text>
      <Text style={{ color: theme.colors.muted, fontFamily: theme.font, fontSize: theme.fontSize.small }}>Pull down to refresh.</Text>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    padding: 16,
  },
  content: {
    padding: 24,
    gap: 8,
  },
  title: {
    fontWeight: 'bold',
    textAlign: 'center',
  },
  link: {
    textDecorationLine: 'underline',
  },
  button: {
    minHeight: 44,
    justifyContent: 'center',
    paddingHorizontal: 24,
    borderRadius: 10,
  },
})
