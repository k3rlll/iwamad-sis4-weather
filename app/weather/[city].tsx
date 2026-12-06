import { useEffect } from 'react';
import { Link, Redirect, Stack, useLocalSearchParams } from 'expo-router';
import { ActivityIndicator, Pressable, RefreshControl, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useCityWeather } from '../../src/api/useWeather';
import { describeWeather } from '../../src/lib/describeWeather';
import { useRecentSearches } from '../../src/storage/RecentSearchesContext';
import { useTheme } from '../../src/theme';

export default function WeatherScreen() {
  const { city = '' } = useLocalSearchParams<{ city: string }>();
  const { data, error, isPending, isError, isRefetching, refetch } = useCityWeather(city);
  const { add } = useRecentSearches();
  const { colors, fontFamily, fontSizes, spacing } = useTheme();

  useEffect(() => {
    if (data) add(data.city.name);
  }, [data, add]);

  if (!city.trim()) return <Redirect href="/" />;

  const cityNotFound = error?.message === 'City not found';
  const styles = StyleSheet.create({
    content: {
      width: '100%',
      maxWidth: 540,
      alignSelf: 'center',
      padding: spacing.large,
      gap: spacing.medium,
    },
    card: {
      gap: spacing.small,
      padding: spacing.large,
      backgroundColor: colors.surface,
      borderColor: colors.border,
      borderWidth: 1,
      borderRadius: spacing.medium,
    },
    body: { color: colors.text, fontFamily, fontSize: fontSizes.body },
    condition: { color: colors.text, fontFamily, fontSize: fontSizes.heading, fontWeight: '600' },
    temperature: { color: colors.text, fontFamily, fontSize: fontSizes.temperature, fontWeight: '700' },
    error: { color: colors.error, fontFamily, fontSize: fontSizes.body },
    button: {
      minHeight: 44,
      justifyContent: 'center',
      alignSelf: 'flex-start',
      paddingHorizontal: spacing.medium,
      backgroundColor: colors.accent,
      borderRadius: spacing.small,
    },
    buttonText: { color: colors.accentText, fontFamily, fontSize: fontSizes.body, fontWeight: '600' },
    attribution: { color: colors.accent, fontFamily, fontSize: fontSizes.small },
    link: { color: colors.accent, fontFamily, fontSize: fontSizes.body, alignSelf: 'flex-start' },
  });

  return (
    <>
      <Stack.Screen options={{ title: data?.city.name ?? city }} />
      <ScrollView
        contentContainerStyle={styles.content}
        refreshControl={
          <RefreshControl
            refreshing={isRefetching}
            onRefresh={() => void refetch()}
            tintColor={colors.accent}
            colors={[colors.accent]}
          />
        }
      >
        {isPending ? (
          <View style={styles.card}>
            <ActivityIndicator color={colors.accent} />
            <Text accessibilityLiveRegion="polite" style={styles.body}>Loading weather</Text>
          </View>
        ) : null}
        {isError ? (
          <View style={styles.card}>
            <Text accessibilityRole="alert" style={styles.error}>
              {cityNotFound ? 'City not found' : 'Could not load the weather'}
            </Text>
            {!cityNotFound ? (
              <Pressable
                accessibilityRole="button"
                disabled={isRefetching}
                onPress={() => void refetch()}
                style={styles.button}
              >
                <Text style={styles.buttonText}>Retry</Text>
              </Pressable>
            ) : null}
          </View>
        ) : null}
        {data ? (
          <View style={styles.card}>
            <Text style={styles.temperature}>{data.current.temperature_2m} °C</Text>
            <Text style={styles.condition}>{describeWeather(data.current.weather_code)}</Text>
            <Text style={styles.body}>Humidity {data.current.relative_humidity_2m}%</Text>
            <Link href="https://open-meteo.com/en/licence" style={styles.attribution}>
              Weather data by Open-Meteo
            </Link>
          </View>
        ) : null}
        <Link href="/" dismissTo style={styles.link}>Back to search</Link>
      </ScrollView>
    </>
  );
}
