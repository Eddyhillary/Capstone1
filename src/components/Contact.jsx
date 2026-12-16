import "../assets/css/contact.css";

function Contact() {
  const sendMessage = (event) => {
    event.preventDefault();

    const form = event.target;

    const name = form.elements.Name.value;
    const email = form.elements.Email.value;
    const subject = form.elements.Subject.value;
    const message = form.elements.Message.value;

    const whatsappMessage = `
Hello GLOBAL VENTURES,

My Name: ${name}
My Email: ${email}

Subject: ${subject}

Message: ${message}
    `;

    const whatsappURL = `https://wa.me/2348132652828?text=${encodeURIComponent(
      whatsappMessage
    )}`;

    window.open(whatsappURL, "_blank");
    
    form.reset();
  };

  return (
    <section className="contact-section container" id="contact">
      <div className="contact-heading">
        <span data-aos="fade-down">GET IN TOUCH</span>

        <h2 data-aos="fade-up">Let's Talk About Your Next Gadget</h2>

        <p data-aos="fade-up">
          Have a question, need assistance or looking for a particular gadget?
          We're always happy to hear from you.
        </p>
      </div>

      <div className="contact-container">
        {/* CONTACT INFORMATION */}
        <div className="contact-info">
          <h3>Contact Information</h3>

          <p className="contact-intro">
            Reach out to GLOBAL VENTURES. Our team is ready to help make your
            shopping experience better.
          </p>

          <div className="contact-details">
            <div className="contact-item">
              <i className="bx bx-phone"></i>
              <div>
                <h4>Call Us</h4>
                <a href="tel:+2348132652828">+234 813 265 2828</a>
              </div>
            </div>

            <div className="contact-item">
              <i className="bx bx-envelope"></i>
              <div>
                <h4>Email Us</h4>
                <a href="mailto:support@globalventure.com">
                  support@globalventure.com
                </a>
              </div>
            </div>

            <div className="contact-item">
              <i className="bx bx-map"></i>
              <div>
                <h4>Our Location</h4>
                <p>Nigeria</p>
              </div>
            </div>
          </div>

          <a
            href="https://wa.me/2348132652828"
            target="_blank"
            rel="noreferrer"
            className="contact-whatsapp"
          >
            <i className="bx bxl-whatsapp"></i>
            Chat With Us on WhatsApp
          </a>

          <div className="contact-decoration">
            <i className="bx bx-mobile-alt"></i>
            <span>SmartPhones. BetterLife.</span>
          </div>
        </div>

        {/* CONTACT FORM */}
        <div className="contact-form-box">
          <h3>Send Us a Message</h3>
          <p>Fill in the details below and we'll be happy to assist.</p>

          <form onSubmit={sendMessage}>
            <div className="contact-input-group">
              <div className="contact-input">
                <label htmlFor="contact-name">Your Name</label>
                <input
                  type="text"
                  id="contact-name"
                  name="Name"
                  placeholder="Enter your full name"
                  required
                />
              </div>

              <div className="contact-input">
                <label htmlFor="contact-email">Email Address</label>
                <input
                  type="email"
                  id="contact-email"
                  name="Email"
                  placeholder="Enter your email"
                  required
                />
              </div>
            </div>

            <div className="contact-input">
              <label htmlFor="contact-subject">Subject</label>
              <input
                type="text"
                id="contact-subject"
                name="Subject"
                placeholder="What is this message about?"
                required
              />
            </div>

            <div className="contact-input">
              <label htmlFor="contact-message">Your Message</label>
              <textarea
                id="contact-message"
                name="Message"
                rows="5"
                placeholder="Write your message here..."
                required
              ></textarea>
            </div>

            <button type="submit" className="contact-submit">
              Send Message
              <i className="bx bx-send"></i>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;