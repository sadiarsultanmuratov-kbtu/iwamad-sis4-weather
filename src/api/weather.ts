export type City = {
  name: string
  country: string
  latitude: number
  longitude: number
}

export type CurrentWeather = {
  temperature: number // °C
  humidity: number // %
  weatherCode: number
}

type GeocodingResponse = {
  results?: { name: string; country?: string; latitude: number; longitude: number }[]
}

type ForecastResponse = {
  current: { temperature_2m: number; relative_humidity_2m: number; weather_code: number }
}

// Step 1: city name -> coordinates
export async function searchCity(name: string): Promise<City> {
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(name)}&count=1`
  const response = await fetch(url)
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`)
  }
  const data: GeocodingResponse = await response.json()
  if (!data.results || data.results.length === 0) {
    throw new Error('City not found') // an unknown city has no results
  }
  const first = data.results[0]
  return {
    name: first.name,
    country: first.country ?? '',
    latitude: first.latitude,
    longitude: first.longitude,
  }
}

// Step 2: coordinates -> weather right now
export async function getCurrentWeather(latitude: number, longitude: number): Promise<CurrentWeather> {
  const url =
    `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}` +
    '&current=temperature_2m,relative_humidity_2m,weather_code'
  const response = await fetch(url)
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`)
  }
  const data: ForecastResponse = await response.json()
  return {
    temperature: data.current.temperature_2m,
    humidity: data.current.relative_humidity_2m,
    weatherCode: data.current.weather_code,
  }
}
