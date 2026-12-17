import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

function Card({ title, text, icon, shaded = false }) {
  return (
    <section className={`card${shaded ? " card--shaded" : ""}`}>
      <div className="card__content">
        <FontAwesomeIcon className="card__icon" icon={icon} aria-hidden="true" />
        <div className="card__copy">
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
      </div>
    </section>
  );
}

export default Card;