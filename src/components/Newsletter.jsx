import { useState } from "react";
import "../assets/css/newsletter.css";

function Newsletter() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    if (!email.trim()) {
      setMessage("Please enter your email address.");
      setMessageType("error");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setMessage("Please enter a valid email address.");
      setMessageType("error");
      return;
    }

    setMessage("Thank you for subscribing to GLOBAL VENTURES!");
    setMessageType("success");
    setEmail("");
  }

  return (
    <section className="newsletter container" id="newsletter">
      <div className="newsletter-content">
        <h2 data-aos="fade-down">Subscribe to Our Newsletter</h2>

        <p data-aos="fade-up">
          Get the latest updates, special offers and exciting deals from GLOBAL
          VENTURES directly in your inbox.
        </p>
      </div>

      <form className="newsletter-form" onSubmit={handleSubmit}>
        <div className="input-box">
          <input
            type="email"
            placeholder="Enter your email address"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />

          <button type="submit">Subscribe</button>
        </div>

        {message && (
          <p className={`newsletter-message ${messageType}`}>{message}</p>
        )}
      </form>
    </section>
  );
}

export default Newsletter;
