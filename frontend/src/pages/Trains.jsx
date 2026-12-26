
import { useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  TrainFront,
  ArrowRight,
  CalendarDays,
  MapPin,
  Users,
  ShieldCheck,
  Headphones,
  TicketCheck,
  Clock3,
  User,
  Mail,
  Phone,
} from "lucide-react";
import { createBooking } from "../services/bookingApi";

const trainServices = [
  {
    icon: TrainFront,
    title: "Domestic Train Tickets",
    description:
      "Plan comfortable train journeys across India's popular destinations with booking assistance.",
  },
  {
    icon: TicketCheck,
    title: "Reservation Assistance",
    description:
      "Get help with train selection, seat availability guidance and reservation enquiries.",
  },
  {
    icon: Clock3,
    title: "Journey Planning",
    description:
      "Get assistance in planning convenient routes and suitable travel schedules.",
  },
];

const benefits = [
  {
    icon: ShieldCheck,
    title: "Reliable Assistance",
    description: "Get dedicated support throughout your train booking enquiry.",
  },
  {
    icon: Headphones,
    title: "Personal Support",
    description: "Our team is available to help with your travel requirements.",
  },
  {
    icon: MapPin,
    title: "Travel Across India",
    description: "Explore railway connections to destinations across the country.",
  },
];

function Trains() {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [journeyDate, setJourneyDate] = useState("");
  const [passengers, setPassengers] = useState("1");

  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [bookingReference, setBookingReference] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const enquiryRef = useRef(null);

  const scrollToEnquiry = () => {
    enquiryRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const handleEnquiry = async (e) => {
    e.preventDefault();

    setSubmitting(true);
    setSuccessMessage("");
    setBookingReference("");
    setErrorMessage("");

    try {
      const bookingData = {
        customer_name: customerName.trim(),
        customer_email: customerEmail.trim(),
        customer_phone: customerPhone.trim(),
        service_type: "train",
        travel_from: from.trim(),
        travel_to: to.trim(),
        travel_date: journeyDate,
        passengers: Number(passengers),
        service_details: {
          booking_type: "Train Ticket Enquiry",
        },
      };

      const result = await createBooking(bookingData);

      setSuccessMessage(result.message);
      setBookingReference(result.booking_reference);

      setFrom("");
      setTo("");
      setJourneyDate("");
      setPassengers("1");
      setCustomerName("");
      setCustomerEmail("");
      setCustomerPhone("");
    } catch (error) {
      setErrorMessage(error.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="trains-page">
      <section className="trains-hero">
        <div className="trains-hero-overlay" />

        <motion.div
          className="trains-hero-content"
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="trains-eyebrow">
            TRAVEL · CONNECT · DISCOVER
          </span>

          <h1>
            Every Journey
            <br />
            Begins With a <span>Track.</span>
          </h1>

          <p>
            Discover the beauty of travelling by train. Let us help you
            plan a comfortable journey across India.
          </p>

          <a
            href="#train-enquiry"
            className="trains-hero-btn"
            onClick={(e) => {
              e.preventDefault();
              scrollToEnquiry();
            }}
          >
            Plan Your Journey <ArrowRight size={18} />
          </a>
        </motion.div>
      </section>

      {/* TRAIN ENQUIRY FORM */}
      <section
        className="trains-booking-section"
        id="train-enquiry"
        ref={enquiryRef}
        style={{ scrollMarginTop: "110px" }}
      >
        <div className="trains-section-heading">
          <span>YOUR JOURNEY STARTS HERE</span>

          <h2>
            {from && to
              ? `Train Journey: ${from} to ${to}`
              : "Plan Your Train Journey"}
          </h2>

          <p>
            Share your departure station, destination and travel date.
            Our team will assist you with suitable train booking options.
          </p>
        </div>

        <motion.form
          className="trains-booking-form"
          onSubmit={handleEnquiry}
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="trains-form-field">
            <label>Full Name</label>
            <div className="trains-input-wrap">
              <User size={19} />
              <input
                type="text"
                placeholder="Enter your full name"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                minLength={2}
                maxLength={150}
                autoComplete="name"
                required
              />
            </div>
          </div>

          <div className="trains-form-field">
            <label>Email Address</label>
            <div className="trains-input-wrap">
              <Mail size={19} />
              <input
                type="email"
                placeholder="Enter your email address"
                value={customerEmail}
                onChange={(e) => setCustomerEmail(e.target.value)}
                maxLength={255}
                autoComplete="email"
                required
              />
            </div>
          </div>

          <div className="trains-form-field">
            <label>Phone Number</label>
            <div className="trains-input-wrap">
              <Phone size={19} />
              <input
                type="tel"
                placeholder="Enter your phone number"
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
                minLength={7}
                maxLength={30}
                autoComplete="tel"
                required
              />
            </div>
          </div>

          <div className="trains-form-field">
            <label>From Station</label>
            <div className="trains-input-wrap">
              <MapPin size={19} />
              <input
                type="text"
                placeholder="Departure station"
                value={from}
                onChange={(e) => setFrom(e.target.value)}
                maxLength={255}
                required
              />
            </div>
          </div>

          <div className="trains-form-field">
            <label>To Station</label>
            <div className="trains-input-wrap">
              <MapPin size={19} />
              <input
                type="text"
                placeholder="Destination station"
                value={to}
                onChange={(e) => setTo(e.target.value)}
                maxLength={255}
                required
              />
            </div>
          </div>

          <div className="trains-form-field">
            <label>Journey Date</label>
            <div className="trains-input-wrap">
              <CalendarDays size={19} />
              <input
                type="date"
                value={journeyDate}
                onChange={(e) => setJourneyDate(e.target.value)}
                min={new Date().toISOString().split("T")[0]}
                required
              />
            </div>
          </div>

          <div className="trains-form-field">
            <label>Passengers</label>
            <div className="trains-input-wrap">
              <Users size={19} />
              <select
                value={passengers}
                onChange={(e) => setPassengers(e.target.value)}
              >
                {[1, 2, 3, 4, 5, 6].map((number) => (
                  <option key={number} value={number}>
                    {number} {number === 1 ? "Passenger" : "Passengers"}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <button
            type="submit"
            className="trains-submit-btn"
            disabled={submitting}
          >
            {submitting ? "Submitting..." : "Send Train Enquiry"}
            {!submitting && <ArrowRight size={18} />}
          </button>

          <p
            style={{
              gridColumn: "1 / -1",
              textAlign: "center",
              margin: "4px 0 0",
              lineHeight: 1.7,
            }}
          >
            No online payment required. Share your journey details and
            our team will contact you with further assistance.
          </p>

          {successMessage && (
            <div
              role="status"
              style={{
                gridColumn: "1 / -1",
                padding: "16px",
                borderRadius: "12px",
                background: "#e8f7ef",
                color: "#176b3a",
                lineHeight: 1.7,
              }}
            >
              <strong>{successMessage}</strong>
              <br />
              Your booking reference: <strong>{bookingReference}</strong>
              <br />
              Our team will contact you regarding your train enquiry.
            </div>
          )}

          {errorMessage && (
            <div
              role="alert"
              style={{
                gridColumn: "1 / -1",
                padding: "14px",
                borderRadius: "12px",
                background: "#fff0f0",
                color: "#b42318",
              }}
            >
              {errorMessage}
            </div>
          )}
        </motion.form>
      </section>

      {/* SERVICES */}
      <section className="trains-services-section">
        <div className="trains-section-heading">
          <span>TRAVEL WITH CONFIDENCE</span>
          <h2>Our Railway Services</h2>
          <p>
            From ticket enquiries to journey planning, we make your
            railway travel experience easier.
          </p>
        </div>

        <div className="trains-services-grid">
          {trainServices.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.div
                className="trains-service-card"
                key={service.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="trains-service-icon">
                  <Icon size={28} />
                </div>

                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* BENEFITS */}
      <section className="trains-benefits-section">
        <div className="trains-section-heading">
          <span>WHY TRAVEL WITH US</span>
          <h2>Your Journey, Our Priority.</h2>
        </div>

        <div className="trains-benefits-grid">
          {benefits.map((benefit) => {
            const Icon = benefit.icon;

            return (
              <div className="trains-benefit-item" key={benefit.title}>
                <Icon size={25} />
                <div>
                  <h3>{benefit.title}</h3>
                  <p>{benefit.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="trains-cta-section">
        <span>LET'S PLAN YOUR NEXT JOURNEY</span>
        <h2>Ready to Explore India by Train?</h2>
        <p>
          Tell us where you want to go. We will help you plan your
          railway journey.
        </p>

        <a
          href="#train-enquiry"
          onClick={(e) => {
            e.preventDefault();
            scrollToEnquiry();
          }}
        >
          Plan Your Train Journey <ArrowRight size={18} />
        </a>
      </section>
    </main>
  );
}

export default Trains;
