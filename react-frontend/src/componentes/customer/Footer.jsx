import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { Link } from "react-router-dom";

function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="customer-footer">
      <div className="customer-footer-main">
        <div className="customer-footer-brand">
          <Link className="customer-footer-logo" to="/">
            Bhala<span>.</span>
          </Link>
          <p>Shopping made simple. We’re here to help you find what you love.</p>
        </div>

        <nav className="customer-footer-nav" aria-label="Footer navigation">
          <h2>Explore</h2>
          <Link to="/">Home</Link>
          <Link to="/shop">Shop</Link>
          <Link to="/about">About us</Link>
          <Link to="/contact">Contact</Link>
        </nav>

        <div className="customer-footer-contact">
          <h2>Get in touch</h2>
          <a href="mailto:jabumadela86@gmail.com">
            <Mail size={17} aria-hidden="true" />
            <span>jabumadela86@gmail.com</span>
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
          <a href="tel:+27633583621">
            <Phone size={17} aria-hidden="true" />
            <span>063-358-3621</span>
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
          <p>
            <MapPin size={17} aria-hidden="true" />
            <span>Midrand, South Africa</span>
          </p>
        </div>
      </div>

      <div className="customer-footer-bottom">
        <span>&copy; {year} Bhala. All rights reserved.</span>
        <a href="#root">Back to top ↑</a>
      </div>
    </footer>
  );
}

export default Footer;
