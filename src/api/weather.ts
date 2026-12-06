export type City = {
  name: string;
  latitude: number;
  longitude: number;
};

export type CurrentWeather = {
  temperature_2m: number;
  relative_humidity_2m: number;
  weather_code: number;
};

export async function searchCity(name: string, signal?: AbortSignal): Promise<City> {
  const url = 'https://geocoding-api.open-meteo.com/v1/search?name=' + encodeURIComponent(name) + '&count=1';
  const response = await fetch(url, { signal });
  if (!response.ok) {
    throw new Error('Could not load the weather');
  }

  const data: { results?: City[] } = await response.json();
  const city = data.results?.[0];
  if (!city) {
    throw new Error('City not found');
  }
  return city;
}

export async function getCurrentWeather(
  latitude: number,
  longitude: number,
  signal?: AbortSignal,
): Promise<CurrentWeather> {
  const url = 'https://api.open-meteo.com/v1/forecast?latitude=' + latitude
    + '&longitude=' + longitude
    + '&current=temperature_2m,relative_humidity_2m,weather_code';
  const response = await fetch(url, { signal });
  if (!response.ok) {
    throw new Error('Could not load the weather');
  }

  const data: { current: CurrentWeather } = await response.json();
  return data.current;
}
