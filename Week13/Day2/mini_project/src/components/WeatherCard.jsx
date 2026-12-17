import { Heart, MapPin, Star } from "lucide-react";

function WeatherCard({ weather, favorite, onFavorite }) {
  return (
    <section className="weather-card" aria-labelledby="weather-city">
      <div className="weather-card-topline">
        <span>
          <MapPin size={15} /> Current conditions
        </span>
        <span>Updated just now</span>
      </div>
      <div className="weather-main">
        <div>
          <p className="eyebrow">{weather.country}</p>
          <h2 id="weather-city">{weather.city}</h2>
          <p className="condition-copy">{weather.current.description}</p>
        </div>
        <div className="temperature">
          <span>{weather.current.temperature}°</span>
          <small>{weather.current.unit}</small>
        </div>
      </div>
      <button
        className={`favorite-button ${favorite ? "is-favorite" : ""}`}
        type="button"
        onClick={() => onFavorite(weather)}
        aria-label={
          favorite ? `Saved ${weather.city} to favorites` : "Save to favorites"
        }
      >
        {favorite ? (
          <Star fill="currentColor" size={17} />
        ) : (
          <Heart size={17} />
        )}{" "}
        {favorite ? "Saved to favorites" : "Save to favorites"}
      </button>
    </section>
  );
}

export default WeatherCard;
