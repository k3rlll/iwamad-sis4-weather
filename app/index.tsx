import { useState } from 'react';
import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import RecentList from '../src/components/RecentList';
import { useTheme } from '../src/theme';

export default function HomeScreen() {
  const [input, setInput] = useState('');
  const [error, setError] = useState('');
  const { colors, fontFamily, fontSizes, spacing } = useTheme();

  function search(value: string) {
    const city = value.trim();
    if (!city) {
      setError('Enter a city name');
      return;
    }
    setError('');
    router.push({ pathname: '/weather/[city]', params: { city } });
  }

  const styles = StyleSheet.create({
    content: {
      width: '100%',
      maxWidth: 540,
      alignSelf: 'center',
      padding: spacing.large,
      gap: spacing.large,
    },
    form: { gap: spacing.small },
    heading: { color: colors.text, fontFamily, fontSize: fontSizes.heading, fontWeight: '700' },
    row: { flexDirection: 'row', gap: spacing.small },
    input: {
      flex: 1,
      minWidth: 0,
      minHeight: 48,
      paddingHorizontal: spacing.medium,
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: spacing.small,
      backgroundColor: colors.surface,
      color: colors.text,
      fontFamily,
      fontSize: fontSizes.body,
    },
    button: {
      minHeight: 48,
      justifyContent: 'center',
      paddingHorizontal: spacing.medium,
      backgroundColor: colors.accent,
      borderRadius: spacing.small,
    },
    buttonText: { color: colors.accentText, fontFamily, fontSize: fontSizes.body, fontWeight: '600' },
    error: { color: colors.error, fontFamily, fontSize: fontSizes.body },
  });

  return (
    <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
      <View style={styles.form}>
        <Text accessibilityRole="header" style={styles.heading}>Search by city</Text>
        <View style={styles.row}>
          <TextInput
            accessibilityLabel="City"
            value={input}
            onChangeText={(value) => {
              setInput(value);
              setError('');
            }}
            onSubmitEditing={() => search(input)}
            autoCorrect={false}
            autoCapitalize="words"
            returnKeyType="search"
            placeholder="e.g. Almaty"
            placeholderTextColor={colors.muted}
            style={styles.input}
          />
          <Pressable accessibilityRole="button" onPress={() => search(input)} style={styles.button}>
            <Text style={styles.buttonText}>Search</Text>
          </Pressable>
        </View>
        {error ? <Text accessibilityRole="alert" style={styles.error}>{error}</Text> : null}
      </View>
      <RecentList onSearch={search} />
    </ScrollView>
  );
}
