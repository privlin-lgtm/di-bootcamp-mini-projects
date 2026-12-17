import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelope, faLocationDot, faMobileScreen } from "@fortawesome/free-solid-svg-icons";

function Contact() {
  function handleSubmit(event) {
    event.preventDefault();
  }

  return (
    <section className="contact" aria-labelledby="contact-title">
      <h2 id="contact-title">Contact us</h2>
      <div className="contact__content">
        <address className="contact__details">
          <p>Contact us and we will get back to you within 24 hours.</p>
          <p><FontAwesomeIcon icon={faLocationDot} aria-hidden="true" />Company Name</p>
          <p><FontAwesomeIcon icon={faMobileScreen} aria-hidden="true" />+256 778 800 900</p>
          <p>
            <FontAwesomeIcon icon={faEnvelope} aria-hidden="true" />
            <a href="mailto:company@gmail.com">company.gmail.com</a>
          </p>
        </address>

        <form className="contact__form" onSubmit={handleSubmit}>
          <label htmlFor="email">Contact</label>
          <input id="email" name="email" type="email" placeholder="email address" required />
          <textarea name="comment" aria-label="Comment" placeholder="comment" required />
          <button type="submit">Send</button>
        </form>
      </div>
    </section>
  );
}

export default Contact;