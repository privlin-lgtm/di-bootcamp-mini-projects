import { CloudSun, Heart, Search } from "lucide-react";
import { NavLink, Outlet } from "react-router-dom";

function Layout() {
  return (
    <div className="app-frame">
      <header className="topbar">
        <NavLink className="brand" to="/">
          <span className="brand-icon">
            <CloudSun size={21} />
          </span>
          <span>Weatherly</span>
        </NavLink>
        <nav aria-label="Main navigation">
          <NavLink className="nav-link" to="/">
            <Search size={16} /> Discover
          </NavLink>
          <NavLink className="nav-link" to="/favorites">
            <Heart size={16} /> Favorites
          </NavLink>
        </nav>
      </header>
      <Outlet />
      <footer>
        Forecast data by AccuWeather ·{" "}
        {import.meta.env.VITE_ACCUWEATHER_API_KEY ? "Live data" : "Demo mode"}
      </footer>
    </div>
  );
}

export default Layout;
