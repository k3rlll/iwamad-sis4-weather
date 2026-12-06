import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { RecentSearchesProvider } from '../src/storage/RecentSearchesContext';
import { useTheme } from '../src/theme';

const queryClient = new QueryClient();

export const unstable_settings = {
  initialRouteName: 'index',
};

export default function RootLayout() {
  const { colors, fontFamily, fontSizes } = useTheme();

  return (
    <QueryClientProvider client={queryClient}>
      <RecentSearchesProvider>
        <Stack
          screenOptions={{
            contentStyle: { backgroundColor: colors.background },
            headerStyle: { backgroundColor: colors.surface },
            headerTintColor: colors.text,
            headerTitleStyle: { fontFamily, fontSize: fontSizes.body },
          }}
        >
          <Stack.Screen name="index" options={{ title: 'Weather forecast' }} />
          <Stack.Screen name="weather/[city]" />
          <Stack.Screen name="+not-found" options={{ title: 'Not found' }} />
        </Stack>
        <StatusBar style="auto" />
      </RecentSearchesProvider>
    </QueryClientProvider>
  );
}
