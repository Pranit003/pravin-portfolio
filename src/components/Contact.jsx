import "./Contact.css";

export default function Contact() {
  return (
    <section className="contact-section" id="contact">
      <h2 className="section-title">Let’s Work Together</h2>
      <p className="section-subtitle">
        I’m always open to DevOps opportunities, collaborations, and discussions.
      </p>

      {/* Contact Cards */}
      <div className="contact-cards">
        <a
          href="mailto:pravin.kalyankar.dev@gmail.com"
          className="contact-card"
        >
          <span className="icon">📧</span>
          <h4>Email</h4>
          <p>pravin.kalyankar.dev@gmail.com</p>
        </a>

        <a href="tel:+919823984109" className="contact-card">
          <span className="icon">📞</span>
          <h4>Phone</h4>
          <p>+91 98239 84109</p>
        </a>

        <div className="contact-card">
          <span className="icon">📍</span>
          <h4>Location</h4>
          <p>Pune, Maharashtra</p>
        </div>
      </div>

      {/* Contact Form */}
      <div className="contact-form-wrapper">
        <h3>Send Me a Message</h3>

        <form
          action="mailto:pravin.kalyankar.dev@gmail.com"
          method="POST"
          encType="text/plain"
          className="contact-form"
        >
          <input
            type="text"
            name="name"
            placeholder="Your Full Name"
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email Address"
            required
          />

          <input
            type="text"
            name="subject"
            placeholder="Subject"
          />

          <textarea
            name="message"
            placeholder="Write your message here..."
            rows="5"
            required
          ></textarea>

          <button type="submit">Send Message</button>
        </form>
      </div>
    </section>
  );
}
