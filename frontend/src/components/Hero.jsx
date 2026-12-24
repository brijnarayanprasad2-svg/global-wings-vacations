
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
    name: "Maldives",
    subtitle: "Island Paradise",
    region: "INDIAN OCEAN",
    image:
      "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=700&q=85",
  },
  {
    name: "Paris",
    subtitle: "City of Love",
    region: "FRANCE",
    image:
      "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=700&q=85",
  },
  {
    name: "Switzerland",
    subtitle: "Alpine Beauty",
    region: "EUROPE",
    image:
      "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=700&q=85",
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
            <span /> TRAVEL · EXPLORE · DISCOVER
          </p>

          <h1>
            GLOBAL WINGS
            <span>VACATIONS</span>
          </h1>

          <h2>Explore Beyond Boundaries.</h2>

          <p className="hero-description">
            Discover extraordinary destinations and create
            unforgettable memories with every journey.
          </p>

          <a href="#services" className="hero-explore-btn">
            Explore Our World <ArrowRight size={18} />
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

              <div className="hero-destination-info">
                <h3>{destination.name}</h3>
                <p>{destination.subtitle}</p>
              </div>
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
              placeholder="Search destination"
              aria-label="Destination"
            />
          </span>
        </label>

        <label className="hero-booking-field">
          <CalendarDays size={23} />
          <span>
            <strong>When?</strong>
            <input
              type="date"
              aria-label="Travel date"
            />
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

        <a href="/tour-packages" className="hero-search-btn">
          <Search size={19} />
          Explore Trips
        </a>
      </motion.div>

      <div className="hero-bottom-note">
        <span>01</span>
        <span className="hero-bottom-line" />
        <span>EXPLORE THE EXTRAORDINARY</span>
      </div>
    </section>
  );
}
