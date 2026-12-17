import { Search } from "lucide-react";
import { useState } from "react";

function SearchPanel({ onSearch, loading }) {
  const [query, setQuery] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    const value = query.trim();
    if (value) onSearch(value);
  }

  return (
    <form className="search-panel" onSubmit={handleSubmit}>
      <label htmlFor="search-city">Search city</label>
      <div className="search-row">
        <div className="search-input-wrap">
          <Search size={19} aria-hidden="true" />
          <input
            id="search-city"
            aria-label="Search city"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Try Tel Aviv, Paris, or Tokyo"
          />
        </div>
        <button type="submit" disabled={loading}>
          {loading ? "Loading..." : "Search weather"}
        </button>
      </div>
      <p className="hint">
        Search any city to see current conditions and a five-day forecast.
      </p>
    </form>
  );
}

export default SearchPanel;
