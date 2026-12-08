import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useRecentSearches } from '../storage/RecentSearchesContext';
import { useTheme } from '../theme';

export default function RecentList({ onSearch }: { onSearch: (city: string) => void }) {
  const { recent, remove } = useRecentSearches();
  const { colors, fontFamily, fontSizes, spacing } = useTheme();
  const styles = StyleSheet.create({
    list: { gap: spacing.small },
    heading: { color: colors.text, fontFamily, fontSize: fontSizes.heading, fontWeight: '700' },
    note: { color: colors.muted, fontFamily, fontSize: fontSizes.small },
    item: {
      minHeight: 44,
      justifyContent: 'center',
      paddingHorizontal: spacing.medium,
      paddingVertical: spacing.small,
      backgroundColor: colors.surface,
      borderColor: colors.border,
      borderWidth: 1,
      borderRadius: spacing.small,
    },
    city: { color: colors.text, fontFamily, fontSize: fontSizes.body },
  });

  return (
    <View style={styles.list}>
      <Text accessibilityRole="header" style={styles.heading}>Recent searches</Text>
      <Text style={styles.note}>
        {recent.length ? 'Tap to search again. Long-press to remove.' : 'No recent searches'}
      </Text>
      {recent.map((city) => (
        <Pressable
          key={city}
          accessibilityRole="button"
          accessibilityHint="Long-press to remove"
          onPress={() => onSearch(city)}
          onLongPress={() => remove(city)}
          style={styles.item}
        >
          <Text style={styles.city}>{city}</Text>
        </Pressable>
      ))}
    </View>
  );
}
