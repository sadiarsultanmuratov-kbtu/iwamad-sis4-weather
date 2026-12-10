import { Link, Stack } from 'expo-router'
import { StyleSheet, Text, View } from 'react-native'
import { useTheme } from '../src/theme'

export default function NotFoundScreen() {
  const theme = useTheme()

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Stack.Screen options={{ title: 'Not found' }} />
      <Text style={[styles.title, { color: theme.colors.text, fontFamily: theme.font, fontSize: theme.fontSize.title }]}>
        Page not found
      </Text>
      <Link href="/" style={[styles.link, { color: theme.colors.primary, fontFamily: theme.font, fontSize: theme.fontSize.body }]}>
        Back to search
      </Link>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  title: {
    fontWeight: 'bold',
  },
  link: {
    textDecorationLine: 'underline',
  },
})
