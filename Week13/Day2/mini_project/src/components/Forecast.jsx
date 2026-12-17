import { Cloud, CloudSun, Sun } from "lucide-react";

const icons = { "01": Sun, "02": CloudSun, "03": Cloud, "04": Cloud };

function Forecast({ days }) {
  return (
    <section className="forecast-section" aria-labelledby="forecast-title">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Plan ahead</p>
          <h2 id="forecast-title">Five-day outlook</h2>
        </div>
        <span>Daily forecast</span>
      </div>
      <div className="forecast-grid">
        {days.map((day) => {
          const Icon = icons[day.icon] ?? CloudSun;
          return (
            <article className="forecast-day" key={day.day}>
              <h3>{day.day}</h3>
              <Icon className="forecast-icon" size={32} />
              <p>{day.description}</p>
              <strong>
                {day.max}° <small>/ {day.min}°</small>
              </strong>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default Forecast;
