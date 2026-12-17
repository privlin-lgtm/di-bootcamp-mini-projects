import { useState } from 'react'
import SearchPanel from '../components/SearchPanel'
import WeatherCard from '../components/WeatherCard'
import Forecast from '../components/Forecast'
import { getWeather, searchCities } from '../api/weatherApi'
import { useFavorites } from '../hooks/useFavorites'

function DiscoverPage() {
  const [weather, setWeather] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const { favorites, addFavorite } = useFavorites()

  async function handleSearch(query) {
    setLoading(true); setError('')
    try { const [city] = await searchCities(query); if (!city) throw new Error('No city found. Try another search.'); setWeather(await getWeather(city)) } catch (reason) { setError(reason.message) } finally { setLoading(false) }
  }

  const saved = weather && favorites.some((item) => item.key === weather.key)

  return <main className="page-content"><div className="hero-copy"><p className="eyebrow">Your local forecast</p><h1>Know the sky<br /><em>before you go.</em></h1><p>Simple, calm weather intelligence for wherever the day takes you.</p></div><SearchPanel onSearch={handleSearch} loading={loading} />{error && <p className="error-message" role="alert">{error}</p>}{weather ? <><WeatherCard weather={weather} favorite={saved} onFavorite={addFavorite} /><Forecast days={weather.forecast} /></> : <div className="empty-weather"><SunIcon /><p>Search for a city to bring the forecast into focus.</p></div>}</main>
}

function SunIcon() { return <span className="empty-sun" aria-hidden="true">☼</span> }
export default DiscoverPage