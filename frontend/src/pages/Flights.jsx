
import { useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  Plane,
  ArrowRight,
  CalendarDays,
  MapPin,
  Users,
  Globe2,
  ShieldCheck,
  Headphones,
  BriefcaseBusiness,
} from "lucide-react";

import { createBooking } from "../services/bookingApi";

function Flights() {
  const [tripType, setTripType] = useState("round");
  const [departure, setDeparture] = useState("");
  const [destination, setDestination] = useState("");
  const [travelDate, setTravelDate] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [travellers, setTravellers] = useState("1 Traveller");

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

  const travellerCount =
    travellers === "6+ Travellers" ? 6 : Number.parseInt(travellers, 10);

  const handleEnquiry = async (event) => {
    event.preventDefault();

    setSubmitting(true);
    setSuccessMessage("");
    setBookingReference("");
    setErrorMessage("");

    try {
      const bookingData = {
        customer_name: customerName.trim(),
        customer_email: customerEmail.trim(),
        customer_phone: customerPhone.trim(),
        service_type: "flight",
        travel_from: departure.trim(),
        travel_to: destination.trim(),
        travel_date: travelDate,
        ...(tripType === "round" && {
          return_date: returnDate,
        }),
        passengers: travellerCount,
        service_details: {
          trip_type: tripType === "round" ? "Round Trip" : "One Way",
          traveller_label: travellers,
        },
      };

      const result = await createBooking(bookingData);

      setSuccessMessage(result.message);
      setBookingReference(result.booking_reference);

      setCustomerName("");
      setCustomerEmail("");
      setCustomerPhone("");
      setDeparture("");
      setDestination("");
      setTravelDate("");
      setReturnDate("");
      setTravellers("1 Traveller");
      setTripType("round");
    } catch (error) {
      setErrorMessage(error.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="flights-page">
      {/* HERO */}
      <section className="flights-hero">
        <div className="flights-hero-overlay" />

        <motion.div
          className="flights-hero-content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="flights-eyebrow">
            <Plane size={17} />
            YOUR JOURNEY STARTS IN THE SKY
          </span>

          <h1>
            India Is
            <span> Just One Flight Away.</span>
          </h1>

          <p>
            Discover the freedom of flying. Explore destinations across India,
            plan your journey and let us help you find the right flight.
          </p>

          <a
            href="#flight-search"
            className="flights-hero-btn"
            onClick={(event) => {
              event.preventDefault();
              scrollToEnquiry();
            }}
          >
            Explore Flights <ArrowRight size={18} />
          </a>
        </motion.div>

        <div className="flights-hero-bottom">
          <span>GLOBAL WINGS VACATIONS</span>
          <span>EXPLORE BEYOND BOUNDARIES.</span>
        </div>
      </section>

      {/* BOOKING FORM */}
      <section
        className="flight-search-section"
        id="flight-search"
        ref={enquiryRef}
        style={{ scrollMarginTop: "110px" }}
      >
        <div className="flight-search-heading">
          <span className="flights-section-tag">PLAN YOUR NEXT JOURNEY</span>

          <h2>
            {tripType === "round"
              ? "Plan Your Round Trip"
              : "Plan Your One-Way Journey"}
          </h2>

          <p>
            Tell us your departure city, destination and travel dates. Our team
            will help you explore suitable flight options across India.
          </p>
        </div>

        <form className="flight-search-card" onSubmit={handleEnquiry}>
          <div className="flight-trip-options">
            <button
              type="button"
              className={tripType === "round" ? "active" : ""}
              onClick={() => {
                setTripType("round");
                setErrorMessage("");
              }}
            >
              Round Trip
            </button>

            <button
              type="button"
              className={tripType === "oneway" ? "active" : ""}
              onClick={() => {
                setTripType("oneway");
                setReturnDate("");
                setErrorMessage("");
              }}
            >
              One Way
            </button>
          </div>

          <div className="flight-form-grid">
            <label className="flight-field">
              <span>
                <MapPin size={16} /> FROM
              </span>
              <input
                type="text"
                placeholder="Departure city or airport"
                value={departure}
                onChange={(event) => setDeparture(event.target.value)}
                required
              />
            </label>

            <label className="flight-field">
              <span>
                <MapPin size={16} /> TO
              </span>
              <input
                type="text"
                placeholder="Destination city or airport"
                value={destination}
                onChange={(event) => setDestination(event.target.value)}
                required
              />
            </label>

            <label className="flight-field">
              <span>
                <CalendarDays size={16} /> DEPARTURE
              </span>
              <input
                type="date"
                value={travelDate}
                min={new Date().toISOString().split("T")[0]}
                onChange={(event) => setTravelDate(event.target.value)}
                required
              />
            </label>

            {tripType === "round" && (
              <label className="flight-field">
                <span>
                  <CalendarDays size={16} /> RETURN
                </span>
                <input
                  type="date"
                  value={returnDate}
                  min={travelDate || new Date().toISOString().split("T")[0]}
                  onChange={(event) => setReturnDate(event.target.value)}
                  required
                />
              </label>
            )}

            <label className="flight-field">
              <span>
                <Users size={16} /> TRAVELLERS
              </span>
              <select
                value={travellers}
                onChange={(event) => setTravellers(event.target.value)}
              >
                <option>1 Traveller</option>
                <option>2 Travellers</option>
                <option>3 Travellers</option>
                <option>4 Travellers</option>
                <option>5 Travellers</option>
                <option>6+ Travellers</option>
              </select>
            </label>
          </div>

          {/* CUSTOMER DETAILS */}
          <div className="flight-customer-details">
            <h3>Contact Details</h3>
            <p>
              Share your contact information so our team can assist you with
              your flight enquiry.
            </p>

            <div className="flight-form-grid">
              <label className="flight-field">
                <span>YOUR NAME</span>
                <input
                  type="text"
                  placeholder="Enter your full name"
                  value={customerName}
                  onChange={(event) => setCustomerName(event.target.value)}
                  minLength={2}
                  maxLength={150}
                  autoComplete="name"
                  required
                />
              </label>

              <label className="flight-field">
                <span>EMAIL ADDRESS</span>
                <input
                  type="email"
                  placeholder="Enter your email address"
                  value={customerEmail}
                  onChange={(event) => setCustomerEmail(event.target.value)}
                  maxLength={255}
                  autoComplete="email"
                  required
                />
              </label>

              <label className="flight-field">
                <span>PHONE NUMBER</span>
                <input
                  type="tel"
                  placeholder="Enter your phone number"
                  value={customerPhone}
                  onChange={(event) => setCustomerPhone(event.target.value)}
                  minLength={7}
                  maxLength={30}
                  autoComplete="tel"
                  required
                />
              </label>
            </div>
          </div>

          {successMessage && (
            <div className="flight-booking-success" role="status">
              <strong>{successMessage}</strong>
              <p>
                Your booking reference:
                <strong> {bookingReference}</strong>
              </p>
              <p>Our team will contact you regarding your flight enquiry.</p>
            </div>
          )}

          {errorMessage && (
            <div className="flight-booking-error" role="alert">
              {errorMessage}
            </div>
          )}

          <button
            type="submit"
            className="flight-submit-btn"
            disabled={submitting}
          >
            {submitting ? "Submitting..." : "Send Flight Enquiry"}
            {!submitting && <ArrowRight size={18} />}
          </button>

          <p className="flight-form-note">
            No online payment required. Our team will contact you regarding
            suitable flight options.
          </p>
        </form>
      </section>

      {/* SERVICES */}
      <section className="flight-services">
        <div className="flight-services-heading">
          <span className="flights-section-tag">EXPLORE THE POSSIBILITIES</span>
          <h2>Flights for Every Journey.</h2>
          <p>
            Whether you are travelling across India for leisure or business,
            we are here to assist.
          </p>
        </div>

        <div className="flight-services-grid">
          <motion.article
            className="flight-service-card"
            whileHover={{ y: -6 }}
          >
            <div className="flight-service-icon">
              <Plane size={27} />
            </div>
            <span>EXPLORE INDIA</span>
            <h3>Domestic Flights</h3>
            <p>
              Plan convenient journeys between cities and destinations across
              India.
            </p>
          </motion.article>

          <motion.article
            className="flight-service-card"
            whileHover={{ y: -6 }}
          >
            <div className="flight-service-icon">
              <Globe2 size={27} />
            </div>
            <span>DISCOVER INDIA</span>
            <h3>Explore Indian Destinations</h3>
            <p>
              Discover flight connections to destinations across India.
            </p>
          </motion.article>

          <motion.article
            className="flight-service-card"
            whileHover={{ y: -6 }}
          >
            <div className="flight-service-icon">
              <BriefcaseBusiness size={27} />
            </div>
            <span>TRAVEL WITH PURPOSE</span>
            <h3>Business Travel</h3>
            <p>
              Get assistance with flight arrangements for business trips and
              professional travel.
            </p>
          </motion.article>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="flight-benefits">
        <div className="flight-benefits-heading">
          <span className="flights-section-tag">TRAVEL WITH CONFIDENCE</span>
          <h2>Your Journey Matters to Us.</h2>
        </div>

        <div className="flight-benefits-grid">
          <div className="flight-benefit">
            <ShieldCheck size={25} />
            <h3>Personal Assistance</h3>
            <p>
              Get support while exploring flight options suited to your journey.
            </p>
          </div>

          <div className="flight-benefit">
            <Globe2 size={25} />
            <h3>Wide Travel Choices</h3>
            <p>
              Explore destinations across India and plan your journey.
            </p>
          </div>

          <div className="flight-benefit">
            <Headphones size={25} />
            <h3>Friendly Support</h3>
            <p>
              Our team is here to assist with your travel-related enquiries.
            </p>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="flights-cta">
        <span>YOUR NEXT JOURNEY AWAITS</span>
        <h2>Ready to Take Off?</h2>
        <p>
          Tell us where you want to go. Let's make your next journey a memorable
          one.
        </p>

        <a
          href="#flight-search"
          onClick={(event) => {
            event.preventDefault();
            scrollToEnquiry();
          }}
        >
          Plan Your Flight <ArrowRight size={18} />
        </a>
      </section>
    </main>
  );
}

export default Flights;
