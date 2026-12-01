import { Pressable, StyleSheet, Text, View } from 'react-native'
import { useRecentSearches } from '../storage/RecentSearchesContext'
import { useTheme } from '../theme'

type RecentListProps = {
  onSelect: (city: string) => void
}

export default function RecentList({ onSelect }: RecentListProps) {
  const { recent, remove } = useRecentSearches()
  const theme = useTheme()

  return (
    <View style={styles.box}>
      <Text style={[styles.heading, { color: theme.colors.text, fontFamily: theme.font, fontSize: theme.fontSize.title }]}>
        Recent searches
      </Text>
      <Text style={{ color: theme.colors.muted, fontFamily: theme.font, fontSize: theme.fontSize.small }}>
        Tap a city to search again. Long-press a city to remove it.
      </Text>

      {recent.length === 0 && (
        <Text style={{ color: theme.colors.muted, fontFamily: theme.font, fontSize: theme.fontSize.body }}>
          No recent searches yet.
        </Text>
      )}

      {recent.map((city) => (
        <Pressable
          key={city}
          onPress={() => onSelect(city)}
          onLongPress={() => remove(city)}
          style={({ pressed }) => [
            styles.row,
            {
              backgroundColor: pressed ? theme.colors.border : theme.colors.card,
              borderColor: theme.colors.border,
            },
          ]}
        >
          <Text style={{ color: theme.colors.text, fontFamily: theme.font, fontSize: theme.fontSize.body }}>{city}</Text>
        </Pressable>
      ))}
    </View>
  )
}

const styles = StyleSheet.create({
  box: {
    gap: 8,
  },
  heading: {
    fontWeight: 'bold',
  },
  row: {
    minHeight: 44,
    justifyContent: 'center',
    paddingHorizontal: 16,
    borderWidth: 1,
    borderRadius: 10,
  },
})
