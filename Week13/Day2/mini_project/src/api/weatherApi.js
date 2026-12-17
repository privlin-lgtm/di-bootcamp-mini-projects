const API_BASE = "https://dataservice.accuweather.com";
const apiKey = import.meta.env.VITE_ACCUWEATHER_API_KEY;

const demoWeather = {
  city: "Tel Aviv",
  country: "Israel",
  key: "215854",
  current: { temperature: 27, unit: "C", description: "Sunny", icon: "01" },
  forecast: [
    { day: "Today", min: 19, max: 27, description: "Sunny", icon: "01" },
    {
      day: "Tomorrow",
      min: 20,
      max: 28,
      description: "Mostly sunny",
      icon: "02",
    },
    { day: "Monday", min: 19, max: 26, description: "Clear skies", icon: "01" },
    {
      day: "Tuesday",
      min: 18,
      max: 25,
      description: "Partly cloudy",
      icon: "03",
    },
    {
      day: "Wednesday",
      min: 17,
      max: 24,
      description: "Light breeze",
      icon: "04",
    },
  ],
};

async function request(path, params) {
  if (!apiKey) {
    return null;
  }

  const search = new URLSearchParams({
    ...params,
    apikey: apiKey,
    language: "en-us",
  });
  const response = await fetch(`${API_BASE}${path}?${search}`);

  if (!response.ok) {
    throw new Error("Weather service is unavailable right now.");
  }

  return response.json();
}

export async function searchCities(query) {
  if (!apiKey) {
    return [
      {
        Key: demoWeather.key,
        LocalizedName: query,
        Country: { LocalizedName: "Demo mode" },
      },
    ];
  }

  return request("/locations/v1/cities/autocomplete", { q: query });
}

export async function getWeather(city) {
  if (!apiKey) {
    return {
      ...demoWeather,
      city: city.LocalizedName,
      country: city.Country?.LocalizedName ?? "Demo mode",
    };
  }

  const current = await request(`/currentconditions/v1/${city.Key}`, {});
  const forecast = await request(`/forecasts/v1/daily/5day/${city.Key}`, {
    metric: "true",
  });
  return normalizeWeather(city, current[0], forecast);
}

function normalizeWeather(city, current, forecast) {
  return {
    city: city.LocalizedName,
    country: city.Country?.LocalizedName,
    key: city.Key,
    current: {
      temperature: Math.round(current.Temperature.Metric.Value),
      unit: "C",
      description: current.WeatherText,
      icon: String(current.WeatherIcon).padStart(2, "0"),
    },
    forecast: forecast.DailyForecasts.map((item, index) => ({
      day:
        index === 0
          ? "Today"
          : new Date(item.Date).toLocaleDateString("en-US", {
              weekday: "long",
            }),
      min: Math.round(item.Temperature.Minimum.Value),
      max: Math.round(item.Temperature.Maximum.Value),
      description: item.Day.IconPhrase,
      icon: String(item.Day.Icon).padStart(2, "0"),
    })),
  };
}
