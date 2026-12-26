import { motion } from "framer-motion";
import {
  MapPin,
  CalendarDays,
  Users,
  Search,
  ArrowRight,
  Bookmark,
} from "lucide-react";

const destinations = [
  {
    name: "Kashmir",
    subtitle: "Paradise on Earth",
    region: "JAMMU & KASHMIR",
    image:
      "https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=900&q=85",
    link: "/tour-packages?destination=Jammu%20%26%20Kashmir",
  },
  {
    name: "Kerala",
    subtitle: "God's Own Country",
    region: "SOUTH INDIA",
    image:
      "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=900&q=85",
    link: "/tour-packages?destination=Kerala",
  },
  {
    name: "Rajasthan",
    subtitle: "Land of Royal Heritage",
    region: "WEST INDIA",
    image:
      "https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?auto=format&fit=crop&w=900&q=85",
    link: "/tour-packages?destination=Rajasthan",
  },
];

export default function Hero() {
  return (
    <section className="hero-section" id="home">
      <div className="hero-shade" />

      <div className="hero-main">
        <motion.div
          className="hero-copy"
          initial={{ opacity: 0, x: -35 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="hero-eyebrow">
            <span /> DISCOVER INDIA · EXPLORE · EXPERIENCE
          </p>

          <h1>
            GLOBAL WINGS
            <span>VACATIONS</span>
          </h1>

          <h2>Explore Incredible India.</h2>

          <p className="hero-description">
            From the mighty Himalayas to tropical beaches and royal
            heritage, discover the incredible beauty of India with
            unforgettable journeys.
          </p>

          <a href="/destinations" className="hero-explore-btn">
            Explore India <ArrowRight size={18} />
          </a>

          <div className="hero-trust">
            <span className="trust-line" />
            <p>YOUR JOURNEY, OUR PASSION.</p>
          </div>
        </motion.div>

        <div className="hero-destinations">
          {destinations.map((destination, index) => (
            <motion.article
              className="hero-destination-card"
              key={destination.name}
              initial={{ opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 + index * 0.18 }}
              style={{
                backgroundImage: `linear-gradient(0deg, rgba(4,35,48,.85), transparent 65%), url("${destination.image}")`,
              }}
            >
              <span className="destination-region">
                {destination.region}
              </span>

              <button
                className="destination-bookmark"
                aria-label={`Save ${destination.name}`}
                onClick={(event) => {
                  event.currentTarget.classList.toggle("saved");
                }}
              >
                <Bookmark size={17} />
              </button>

              <a
                href={destination.link}
                className="hero-destination-info"
                aria-label={`Explore ${destination.name}`}
              >
                <h3>{destination.name}</h3>
                <p>{destination.subtitle}</p>
              </a>
            </motion.article>
          ))}
        </div>
      </div>

      <motion.div
        className="hero-booking"
        id="booking"
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.6 }}
      >
        <label className="hero-booking-field">
          <MapPin size={23} />
          <span>
            <strong>Where to?</strong>
            <input
              type="text"
              placeholder="Search Indian destinations"
              aria-label="Destination"
            />
          </span>
        </label>

        <label className="hero-booking-field">
          <CalendarDays size={23} />
          <span>
            <strong>When?</strong>
            <input type="date" aria-label="Travel date" />
          </span>
        </label>

        <label className="hero-booking-field">
          <Users size={23} />
          <span>
            <strong>Travellers</strong>
            <select defaultValue="2" aria-label="Number of travellers">
              <option value="1">1 Person</option>
              <option value="2">2 Persons</option>
              <option value="3">3 Persons</option>
              <option value="4">4 Persons</option>
              <option value="5">5+ Persons</option>
            </select>
          </span>
        </label>

        <a href="/destinations" className="hero-search-btn">
          <Search size={19} />
          Explore Trips
        </a>
      </motion.div>

      <div className="hero-bottom-note">
        <span>01</span>
        <span className="hero-bottom-line" />
        <span>EXPLORE INCREDIBLE INDIA</span>
      </div>
    </section>
  );
}