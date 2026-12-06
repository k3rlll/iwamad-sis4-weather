import { useQuery } from '@tanstack/react-query';
import { getCurrentWeather, searchCity } from './weather';

export function useCityWeather(name: string) {
  const cityName = name.trim().toLowerCase();

  return useQuery({
    queryKey: ['weather', cityName],
    enabled: cityName.length > 0,
    staleTime: 5 * 60 * 1000,
    networkMode: 'always',
    retry: (count, error) => error.message !== 'City not found' && count < 2,
    queryFn: async ({ signal }) => {
      const city = await searchCity(cityName, signal);
      const current = await getCurrentWeather(city.latitude, city.longitude, signal);
      return { city, current };
    },
  });
}
