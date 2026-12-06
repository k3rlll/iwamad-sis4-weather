import { Link } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { useTheme } from '../src/theme';

export default function NotFoundScreen() {
  const { colors, fontFamily, fontSizes, spacing } = useTheme();
  const styles = StyleSheet.create({
    content: { width: '100%', maxWidth: 540, alignSelf: 'center', padding: spacing.large, gap: spacing.medium },
    message: { color: colors.text, fontFamily, fontSize: fontSizes.heading, fontWeight: '700' },
    link: { color: colors.accent, fontFamily, fontSize: fontSizes.body, alignSelf: 'flex-start' },
  });

  return (
    <View style={styles.content}>
      <Text accessibilityRole="header" style={styles.message}>Page not found</Text>
      <Link href="/" dismissTo style={styles.link}>Back to search</Link>
    </View>
  );
}
