
import { motion } from "framer-motion";
import {
  Globe2,
  Compass,
  Heart,
  ShieldCheck,
  Headphones,
  Sparkles,
  ArrowRight,
} from "lucide-react";

const reasons = [
  {
    icon: Compass,
    title: "Personalized Journeys",
    description:
      "Travel experiences designed around your interests, comfort and travel goals.",
  },
  {
    icon: ShieldCheck,
    title: "Trusted Travel Support",
    description:
      "Reliable assistance to help make your travel planning smooth and stress-free.",
  },
  {
    icon: Heart,
    title: "Customer First",
    description:
      "Your comfort, preferences and satisfaction remain at the heart of our service.",
  },
  {
    icon: Headphones,
    title: "Dedicated Assistance",
    description:
      "Our team is here to guide you throughout your travel planning journey.",
  },
];

function About() {
  return (
    <main className="about-page">

      {/* Hero Section */}
      <section className="about-hero">
        <div className="about-hero-overlay" />

        <motion.div
          className="about-hero-content"
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="about-eyebrow">
            <Globe2 size={16} /> DISCOVER OUR STORY
          </span>

          <h1>
            Travel Beyond
            <span> The Ordinary.</span>
          </h1>

          <p>
            Every journey begins with a dream. We help turn those
            dreams into unforgettable travel experiences.
          </p>

          <a href="/contact" className="about-hero-btn">
            Plan Your Journey <ArrowRight size={18} />
          </a>
        </motion.div>
      </section>

      {/* Our Story */}
      <section className="about-story">
        <motion.div
          className="about-story-image"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <img
            src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1000"
            alt="Beautiful mountain travel destination"
          />

          <div className="about-image-label">
            <Sparkles size={20} />
            <span>Explore Beyond Boundaries.</span>
          </div>
        </motion.div>

        <motion.div
          className="about-story-content"
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="about-section-tag">WHO WE ARE</span>

          <h2>
            Making Every
            <span> Journey Meaningful.</span>
          </h2>

          <p>
            Global Wings Vacations is a travel-focused brand built
            around the idea that exploring new places should be
            exciting, comfortable and easy to plan.
          </p>

          <p>
            From vehicle rentals and ticket booking to holiday
            packages, hotels and adventure experiences, we bring
            different travel services together in one place.
          </p>

          <p>
            Whether you are planning a family holiday, a solo
            adventure or a business trip, we are here to help
            you plan your next journey.
          </p>

          <a href="/services" className="about-text-link">
            Explore Our Services <ArrowRight size={17} />
          </a>
        </motion.div>
      </section>

      {/* Mission and Vision */}
      <section className="about-purpose">
        <div className="about-purpose-heading">
          <span className="about-section-tag">WHAT DRIVES US</span>
          <h2>Our Mission & Vision</h2>
          <p>
            Creating better ways to discover the world, one journey at a time.
          </p>
        </div>

        <div className="about-purpose-grid">
          <motion.div
            className="about-purpose-card"
            whileHover={{ y: -7 }}
          >
            <div className="about-purpose-icon">
              <Compass size={28} />
            </div>
            <h3>Our Mission</h3>
            <p>
              To make travel planning convenient and accessible by
              bringing together dependable travel services and
              personalized assistance.
            </p>
          </motion.div>

          <motion.div
            className="about-purpose-card"
            whileHover={{ y: -7 }}
          >
            <div className="about-purpose-icon">
              <Globe2 size={28} />
            </div>
            <h3>Our Vision</h3>
            <p>
              To become a trusted travel brand that inspires people
              to explore new destinations and create meaningful
              memories around the world.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="about-why">
        <div className="about-purpose-heading">
          <span className="about-section-tag">THE DIFFERENCE</span>
          <h2>Why Travel With Us?</h2>
          <p>
            Thoughtful planning and helpful support for journeys that matter.
          </p>
        </div>

        <div className="about-reasons-grid">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;

            return (
              <motion.div
                className="about-reason-card"
                key={reason.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.12 }}
              >
                <div className="about-reason-icon">
                  <Icon size={25} />
                </div>

                <h3>{reason.title}</h3>
                <p>{reason.description}</p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Final CTA */}
      <section className="about-cta">
        <h2>Ready for Your Next Adventure?</h2>
        <p>
          Tell us where you want to go. Let's start planning your journey.
        </p>
        <a href="/contact">
          Get in Touch <ArrowRight size={18} />
        </a>
      </section>

    </main>
  );
}

export default About;
