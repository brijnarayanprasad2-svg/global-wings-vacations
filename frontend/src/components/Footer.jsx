
import {
  Globe2,
  MapPin,
  Mail,
  ArrowUpRight,
} from "lucide-react";

import { Link } from "react-router-dom";

const Footer = () => {
  const services = [
    { name: "Vehicle Rentals", href: "/rentals" },
    { name: "Flight Booking", href: "/flights" },
    { name: "Train Booking", href: "/trains" },
    { name: "Tour Packages", href: "/tour-packages" },
    { name: "Hotels & Resorts", href: "/hotels" },
    { name: "Adventures", href: "/adventures" },
  ];

  const quickLinks = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Contact Us", href: "/contact" },
  ];

  return (
    <footer className="footer-section">
      <div className="footer-container">
        <div className="footer-main">

          {/* BRAND */}
          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              <span className="footer-logo-icon">
                <Globe2 size={25} />
              </span>

              <span>
                GLOBAL WINGS
                <small>VACATIONS</small>
              </span>
            </Link>

            <p>
              Explore the world with confidence. We create memorable journeys
              with comfortable travel, trusted services and experiences worth
              remembering.
            </p>

            <h4>Explore Beyond Boundaries.</h4>

            {/* SOCIAL LINKS */}
            <div className="footer-socials">

              {/* INSTAGRAM */}
              <a
                href="https://www.instagram.com/globalwingsvacations?knvt=cXVrNXFsc25qM3ow"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
              >
                <svg
                  viewBox="0 0 24 24"
                  width="19"
                  height="19"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </a>

              {/* FACEBOOK */}
              <a
                href="https://www.facebook.com/share/1Dq47LyZNt/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
              >
                <svg
                  viewBox="0 0 24 24"
                  width="19"
                  height="19"
                  fill="currentColor"
                >
                  <path d="M13.5 21v-8.2h2.8l.4-3.2h-3.2V7.5c0-.9.3-1.5 1.6-1.5h1.7V3.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.3H7.3v3.2h2.8V21h3.4Z" />
                </svg>
              </a>

            </div>
          </div>

          {/* QUICK LINKS */}
          <div className="footer-links">
            <h3>Quick Links</h3>

            {quickLinks.map((link) => (
              <Link to={link.href} key={link.name}>
                {link.name}
                <ArrowUpRight size={14} />
              </Link>
            ))}
          </div>

          {/* SERVICES */}
          <div className="footer-links">
            <h3>Our Services</h3>

            {services.map((service) => (
              <Link to={service.href} key={service.name}>
                {service.name}
                <ArrowUpRight size={14} />
              </Link>
            ))}
          </div>

          {/* CONTACT */}
          <div className="footer-contact">
            <h3>Get In Touch</h3>

            <a href="mailto:globalwingsvacations@gmail.com">
              <Mail size={18} />
              <span>globalwingsvacations@gmail.com</span>
            </a>

            <div>
              <MapPin size={18} />
              <span>India</span>
            </div>

            <p className="footer-contact-note">
              Have a travel plan in mind? Let’s make it happen.
            </p>

            <Link to="/contact" className="footer-contact-btn">
              Contact Our Team
              <ArrowUpRight size={17} />
            </Link>
          </div>

        </div>

        {/* COPYRIGHT */}
        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} Global Wings Vacations. All rights
            reserved.
          </p>

          <div>
            <Link to="/privacy-policy">Privacy Policy</Link>
            <Link to="/terms">Terms & Conditions</Link>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
