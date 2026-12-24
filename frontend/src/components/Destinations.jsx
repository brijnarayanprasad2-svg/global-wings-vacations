
import { motion } from "framer-motion";
import { ArrowUpRight, MapPin } from "lucide-react";

const destinations = [
  {
    name: "Rishikesh",
    location: "Uttarakhand, India",
    category: "Adventure & Nature",
    image:
      "https://images.unsplash.com/photo-1609948543911-7f01ff385be5?w=900&q=85",
    size: "large",
  },
  {
    name: "Manali",
    location: "Himachal Pradesh, India",
    category: "Mountains",
    image:
      "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=800&q=85",
    size: "normal",
  },
  {
    name: "Goa",
    location: "India",
    category: "Beaches",
    image:
      "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800&q=85",
    size: "normal",
  },
  {
    name: "Kashmir",
    location: "Jammu & Kashmir, India",
    category: "Nature & Relaxation",
    image:
      "https://images.unsplash.com/photo-1595815771614-ade9d652a65d?w=800&q=85",
    size: "normal",
  },
  {
    name: "Jaipur",
    location: "Rajasthan, India",
    category: "Culture & Heritage",
    image:
      "https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?w=800&q=85",
    size: "normal",
  },
];

export default function Destinations() {
  return (
    <section className="destinations-section" id="destinations">
      <div className="destinations-heading">
        <div>
          <p className="section-eyebrow">EXPLORE THE WORLD</p>
          <h2>
            Destinations Worth
            <span> Discovering.</span>
          </h2>
          <p className="destinations-subtitle">
            From breathtaking mountains to beautiful beaches,
            find inspiration for your next unforgettable journey.
          </p>
        </div>

        <a href="/tour-packages" className="destination-view-all">
          Explore All <ArrowUpRight size={18} />
        </a>
      </div>

      <div className="destinations-grid">
        {destinations.map((destination, index) => (
          <motion.a
            href="/tour-packages"
            key={destination.name}
            className={`destination-card ${destination.size}`}
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            style={{
              backgroundImage: `
                linear-gradient(
                  0deg,
                  rgba(5, 35, 49, .85),
                  rgba(5, 35, 49, .02) 75%
                ),
                url("${destination.image}")
              `,
            }}
          >
            <div className="destination-card-content">
              <span className="destination-category">
                {destination.category}
              </span>

              <h3>{destination.name}</h3>

              <p>
                <MapPin size={14} />
                {destination.location}
              </p>
            </div>

            <span className="destination-arrow">
              <ArrowUpRight size={20} />
            </span>
          </motion.a>
        ))}
      </div>
    </section>
  );
}
