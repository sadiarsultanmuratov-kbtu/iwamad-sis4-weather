import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { Stack } from 'expo-router'
import { RecentSearchesProvider } from '../src/storage/RecentSearchesContext'
import { useTheme } from '../src/theme'

// one cache for the whole app, created once (outside the component)
const queryClient = new QueryClient()

export default function RootLayout() {
  const theme = useTheme()

  return (
    <QueryClientProvider client={queryClient}>
      <RecentSearchesProvider>
        <Stack
          screenOptions={{
            headerStyle: { backgroundColor: theme.colors.card },
            headerTintColor: theme.colors.text,
            contentStyle: { backgroundColor: theme.colors.background },
          }}
        >
          <Stack.Screen name="index" options={{ title: 'Weather' }} />
        </Stack>
      </RecentSearchesProvider>
    </QueryClientProvider>
  )
}
