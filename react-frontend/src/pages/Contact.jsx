import { ArrowDown, MapPin } from "lucide-react";
import ContactForm from "../componentes/customer/ContactForm";

function Contact() {
  return (
    <main className="contact-page">
      <section className="contact-hero">
        <div className="contact-hero-copy">
          <span className="contact-eyebrow">We’re here to help</span>
          <h1>Let’s talk about what you need.</h1>
          <p>
            Questions about an order or need a hand finding the right thing?
            Send us a message and our team will be happy to help.
          </p>
          <a className="contact-scroll-link" href="#contact-form">
            Get in touch <ArrowDown size={16} aria-hidden="true" />
          </a>
        </div>
        <div className="contact-location">
          <span className="contact-location-icon">
            <MapPin size={20} aria-hidden="true" />
          </span>
          <div>
            <span className="contact-location-label">Find us</span>
            <p>4620 Ivory Park, Sibiya street, Ext 6</p>
            <p>Midrand, 1685</p>
          </div>
        </div>
      </section>
      <div id="contact-form" className="contact-form-section">
        <ContactForm />
      </div>
    </main>
  );
}

export default Contact;
