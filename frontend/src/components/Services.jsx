
import { motion } from "framer-motion";
import {
  CarFront,
  Plane,
  TrainFront,
  BriefcaseBusiness,
  Hotel,
  Mountain,
  ArrowUpRight,
} from "lucide-react";

const services = [
  {
    title: "Vehicle Rentals",
    description:
      "Cars, motorcycles, scooty and buses for every kind of journey.",
    icon: CarFront,
    number: "01",
    link: "/rentals",
  },
  {
    title: "Flight Tickets",
    description:
      "Explore destinations with convenient flight booking assistance.",
    icon: Plane,
    number: "02",
    link: "/flights",
  },
  {
    title: "Train Tickets",
    description:
      "Plan comfortable railway journeys across India.",
    icon: TrainFront,
    number: "03",
    link: "/trains",
  },
  {
    title: "Tour Packages",
    description:
      "Experience memorable holidays and curated journeys.",
    icon: BriefcaseBusiness,
    number: "04",
    link: "/tour-packages",
  },
  {
    title: "Hotels & Resorts",
    description:
      "Discover beautiful stays for your next getaway.",
    icon: Hotel,
    number: "05",
    link: "/hotels",
  },
  {
    title: "Adventures",
    description:
      "Discover exciting outdoor experiences across India.",
    icon: Mountain,
    number: "06",
    link: "/adventures",
  },
];

export default function Services() {
  return (
    <section className="services-section" id="services">
      <div className="services-heading">
        <p className="section-eyebrow">WHAT WE OFFER</p>

        <h2>
          Everything You Need,
          <span> One Journey Away.</span>
        </h2>

        <p className="services-subtitle">
          From comfortable transportation to unforgettable
          adventures, discover everything for your perfect journey.
        </p>
      </div>

      <div className="services-grid">
        {services.map((service, index) => {
          const Icon = service.icon;

          return (
            <motion.a
              href={service.link}
              key={service.number}
              className="service-card"
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
              }}
            >
              <div className="service-card-top">
                <span>{service.number}</span>
                <ArrowUpRight size={21} />
              </div>

              <div className="service-icon">
                <Icon size={31} strokeWidth={1.7} />
              </div>

              <h3>{service.title}</h3>
              <p>{service.description}</p>

              <span className="service-discover">
                Discover Service →
              </span>
            </motion.a>
          );
        })}
      </div>
    </section>
  );
}
