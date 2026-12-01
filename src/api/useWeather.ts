import { useQuery } from '@tanstack/react-query'
import { getCurrentWeather, searchCity } from './weather'

export function useCityWeather(name: string) {
  return useQuery({
    queryKey: ['weather', name.toLowerCase()], // "Almaty" and "almaty" share one cache entry
    queryFn: async () => {
      const city = await searchCity(name)
      const weather = await getCurrentWeather(city.latitude, city.longitude)
      return { city, weather }
    },
    staleTime: 10 * 60 * 1000, // 10 minutes: searching again shows it at once
    // do not retry a city that does not exist
    retry: (count, error) => error.message !== 'City not found' && count < 2,
  })
}
