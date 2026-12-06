import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useRecentSearches } from '../storage/RecentSearchesContext';
import { useTheme } from '../theme';

type Props = {
  onSearch: (city: string) => void;
};

export default function RecentList({ onSearch }: Props) {
  const { recent, clear } = useRecentSearches();
  const { colors, fontFamily, fontSizes, spacing } = useTheme();

  if (recent.length === 0) return null;

  const styles = StyleSheet.create({
    container: { gap: spacing.small },
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    title: { color: colors.text, fontFamily, fontSize: fontSizes.body, fontWeight: '600' },
    clear: { color: colors.accent, fontFamily, fontSize: fontSizes.small },
    item: {
      minHeight: 44,
      justifyContent: 'center',
      paddingHorizontal: spacing.medium,
      backgroundColor: colors.surface,
      borderColor: colors.border,
      borderWidth: 1,
      borderRadius: spacing.small,
    },
    itemText: { color: colors.text, fontFamily, fontSize: fontSizes.body },
  });

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text accessibilityRole="header" style={styles.title}>Recent searches</Text>
        <Pressable accessibilityRole="button" onPress={clear} hitSlop={8}>
          <Text style={styles.clear}>Clear</Text>
        </Pressable>
      </View>
      {recent.map((city) => (
        <Pressable key={city} accessibilityRole="button" onPress={() => onSearch(city)} style={styles.item}>
          <Text style={styles.itemText}>{city}</Text>
        </Pressable>
      ))}
    </View>
  );
}
