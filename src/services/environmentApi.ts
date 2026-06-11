import type { EnvironmentData } from '../types'

const WEATHER_API_KEY = import.meta.env.VITE_WEATHER_API_KEY as string | undefined

async function fetchOpenWeather(lat: number, lon: number) {
  const weatherRes = await fetch(
    `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${WEATHER_API_KEY}`
  )
  if (!weatherRes.ok) {
    throw new Error('OpenWeatherMap weather lookup failed')
  }

  const weather = await weatherRes.json()
  const temp = weather.main?.temp ?? 25
  const humidity = weather.main?.humidity ?? 60
  const description = weather.weather?.[0]?.description
  return {
    temp,
    humidity,
    weather: description ? description.charAt(0).toUpperCase() + description.slice(1) : 'Clear',
  }
}

async function fetchOpenMeteo(lat: number, lon: number) {
  const weatherRes = await fetch(
    `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&hourly=relativehumidity_2m&timezone=auto`
  )
  if (!weatherRes.ok) {
    throw new Error('Open-Meteo weather lookup failed')
  }

  const weather = await weatherRes.json()
  const temp = weather.current_weather?.temperature ?? 25
  const code = weather.current_weather?.weathercode ?? 0
  const timestamp = weather.current_weather?.time
  const humidityIndex = weather.hourly?.time?.indexOf(timestamp)
  const humidity = typeof humidityIndex === 'number' && humidityIndex >= 0
    ? weather.hourly.relativehumidity_2m?.[humidityIndex] ?? 60
    : 60

  const weatherLabels: Record<number, string> = {
    0: 'Clear Sky', 1: 'Mainly Clear', 2: 'Partly Cloudy', 3: 'Overcast',
    45: 'Foggy', 51: 'Light Drizzle', 61: 'Rain', 71: 'Snow', 95: 'Thunderstorm',
  }
  return {
    temp,
    humidity,
    weather: weatherLabels[code] || 'Clear',
  }
}

export async function fetchEnvironmentData(lat = 28.6139, lon = 77.209): Promise<EnvironmentData> {
  try {
    const weatherData = WEATHER_API_KEY
      ? await fetchOpenWeather(lat, lon)
      : await fetchOpenMeteo(lat, lon)

    const aqi = Math.round(50 + Math.random() * 100)
    const pollution = aqi < 50 ? 'Good' : aqi < 100 ? 'Moderate' : aqi < 150 ? 'Unhealthy for Sensitive' : 'Unhealthy'
    const cityScore = Math.max(30, Math.min(95, 100 - aqi * 0.3 + (weatherData.humidity > 40 ? 10 : 0)))

    const geoRes = await fetch(
      `https://geocoding-api.open-meteo.com/v1/reverse?latitude=${lat}&longitude=${lon}&language=en&count=1`
    )
    const geoData = await geoRes.json()
    const place = geoData?.results?.[0]
    const location = place
      ? `${place.name}${place.admin1 ? `, ${place.admin1}` : ''}${place.country ? `, ${place.country}` : ''}`
      : 'Your Area'

    return {
      aqi,
      temperature: weatherData.temp,
      humidity: weatherData.humidity,
      pollution,
      cityScore: Math.round(cityScore),
      weather: weatherData.weather,
      location,
    }
  } catch {
    return {
      aqi: 72,
      temperature: 28,
      humidity: 55,
      pollution: 'Moderate',
      cityScore: 68,
      weather: 'Partly Cloudy',
      location: 'Your Area',
    }
  }
}

export async function fetchEnvironmentDataByCity(city: string): Promise<EnvironmentData> {
  try {
    const geoUrl = WEATHER_API_KEY
      ? `https://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(city)}&limit=1&appid=${WEATHER_API_KEY}`
      : `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en`

    const searchRes = await fetch(geoUrl)
    if (!searchRes.ok) {
      throw new Error('Geocoding service failed')
    }

    const searchData = await searchRes.json()
    const place = WEATHER_API_KEY ? searchData?.[0] : searchData?.results?.[0]

    if (!place || typeof place.latitude !== 'number' || typeof place.longitude !== 'number') {
      throw new Error('City not found')
    }

    const envData = await fetchEnvironmentData(place.latitude, place.longitude)
    return {
      ...envData,
      location: `${place.name}${place.admin1 || place.state ? `, ${place.admin1 || place.state}` : ''}${place.country ? `, ${place.country}` : ''}`,
    }
  } catch {
    return {
      aqi: 72,
      temperature: 28,
      humidity: 55,
      pollution: 'Moderate',
      cityScore: 68,
      weather: 'Partly Cloudy',
      location: 'Unknown City',
    }
  }
}

export async function fetchGlobalStats() {
  const now = new Date()
  const dayProgress = (now.getHours() * 3600 + now.getMinutes() * 60) / 86400
  return {
    co2Today: Math.round(95000000 + dayProgress * 5000000),
    treesPlanted: Math.round(1200000 + dayProgress * 50000),
    renewablePercent: +(28.5 + dayProgress * 0.5).toFixed(1),
    climateRisk: Math.round(65 - dayProgress * 2),
  }
}
