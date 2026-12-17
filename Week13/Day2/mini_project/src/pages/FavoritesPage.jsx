import { Heart, Trash2 } from 'lucide-react'
import { useFavorites } from '../hooks/useFavorites'
import Forecast from '../components/Forecast'

function FavoritesPage() {
  const { favorites, removeFavorite } = useFavorites()
  return <main className="page-content"><div className="page-title-row"><div><p className="eyebrow">Saved places</p><h1>Your favorites.</h1><p>Quick access to the places you check most.</p></div><Heart className="page-title-icon" size={48} /></div>{favorites.length === 0 ? <div className="empty-favorites"><Heart size={30} /><h2>No favorites yet</h2><p>Save a city from the Discover page and it will appear here.</p></div> : <div className="favorites-list">{favorites.map((weather) => <article className="favorite-card" key={weather.key}><div><p className="eyebrow">{weather.country}</p><h2>{weather.city}</h2><p>{weather.current.description} · {weather.current.temperature}°{weather.current.unit}</p></div><div className="favorite-actions"><button className="ghost-button" type="button" onClick={() => removeFavorite(weather.key)} aria-label={`Remove ${weather.city}`}><Trash2 size={17} /> Remove</button><Forecast days={weather.forecast} /></div></article>)}</div>}</main>
}

export default FavoritesPage