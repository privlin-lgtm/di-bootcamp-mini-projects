import { useEffect, useState } from "react";

const STORAGE_KEY = "weather-favorites";

export function useFavorites() {
  const [favorites, setFavorites] = useState(() =>
    JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]"),
  );

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
  }, [favorites]);

  function addFavorite(weather) {
    setFavorites((current) =>
      current.some((item) => item.key === weather.key)
        ? current
        : [...current, weather],
    );
  }

  function removeFavorite(key) {
    setFavorites((current) => current.filter((item) => item.key !== key));
  }

  return { favorites, addFavorite, removeFavorite };
}
