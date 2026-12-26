
import { useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  Hotel,
  ArrowRight,
  CalendarDays,
  MapPin,
  Users,
  Waves,
  Mountain,
  Heart,
  ShieldCheck,
  Headphones,
  Sparkles,
  User,
  Mail,
  Phone,
} from "lucide-react";
import { createBooking } from "../services/bookingApi";

const stayCategories = [
  {
    icon: Hotel,
    title: "Luxury Hotels",
    roomType: "Luxury Hotel",
    description:
      "Experience exceptional hospitality, elegant spaces and premium comfort.",
    image:
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1000&q=85",
  },
  {
    icon: Waves,
    title: "Beach Resorts",
    roomType: "Beach Resort",
    description:
      "Wake up to beautiful ocean views and relaxing coastal experiences.",
    image:
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=900&q=85",
  },
  {
    icon: Mountain,
    title: "Mountain Resorts",
    roomType: "Mountain Resort",
    description:
      "Enjoy peaceful mountain escapes surrounded by breathtaking scenery.",
    image:
      "https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=1000&q=85",
  },
  {
    icon: Users,
    title: "Family Stays",
    roomType: "Family Stay",
    description: "Find welcoming accommodation for memorable family holidays.",
    image:
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=900&q=85",
  },
  {
    icon: Heart,
    title: "Romantic Stays",
    roomType: "Romantic Stay",
    description:
      "Discover intimate escapes designed for special moments together.",
    image:
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1000&q=85",
  },
  {
    icon: Sparkles,
    title: "Boutique Hotels",
    roomType: "Boutique Hotel",
    description:
      "Explore distinctive stays with character, charm and personalised hospitality.",
    image:
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1000&q=85",
  },
];

const benefits = [
  {
    icon: ShieldCheck,
    title: "Trusted Assistance",
    description:
      "Get personal assistance while exploring suitable accommodation.",
  },
  {
    icon: Sparkles,
    title: "Stay Recommendations",
    description:
      "Find accommodation based on your destination and travel preferences.",
  },
  {
    icon: Headphones,
    title: "Dedicated Support",
    description: "Our team is ready to help with your hotel booking enquiries.",
  },
];

function Hotels() {
  const [destination, setDestination] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("2");
  const [roomType, setRoomType] = useState("Luxury Hotel");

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

  const handleStayEnquiry = (selectedRoomType) => {
    setRoomType(selectedRoomType);
    setSuccessMessage("");
    setBookingReference("");
    setErrorMessage("");

    setTimeout(() => {
      scrollToEnquiry();
    }, 100);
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
        service_type: "hotel",
        travel_to: destination.trim(),
        travel_date: checkIn,
        return_date: checkOut,
        passengers: Number(guests),
        service_details: {
          stay_preference: roomType,
          check_in: checkIn,
          check_out: checkOut,
        },
      };

      const result = await createBooking(bookingData);

      setSuccessMessage(result.message);
      setBookingReference(result.booking_reference);

      setDestination("");
      setCheckIn("");
      setCheckOut("");
      setGuests("2");
      setRoomType("Luxury Hotel");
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
    <main className="hotels-page">
      {/* HERO */}
      <section className="hotels-hero">
        <div className="hotels-hero-overlay" />

        <motion.div
          className="hotels-hero-content"
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="hotels-eyebrow">
            RELAX · RECHARGE · EXPERIENCE
          </span>

          <h1>
            Stay Somewhere
            <br />
            <span>Extraordinary.</span>
          </h1>

          <p>
            From luxurious escapes to peaceful retreats across India,
            discover stays that make every journey even more memorable.
          </p>

          <a
            href="#hotel-enquiry"
            className="hotels-hero-btn"
            onClick={(e) => {
              e.preventDefault();
              scrollToEnquiry();
            }}
          >
            Find Your Perfect Stay <ArrowRight size={18} />
          </a>
        </motion.div>

        <div className="hotels-hero-caption">
          <span>COMFORT MEETS EXPERIENCE.</span>
        </div>
      </section>

      {/* STAY CATEGORIES */}
      <section className="hotels-intro" id="explore-stays">
        <div className="hotels-section-heading">
          <span>DISCOVER YOUR PERFECT STAY</span>
          <h2>Stay Experiences for Every Journey.</h2>
          <p>
            Whether you prefer a luxury hotel, a beautiful beach resort or a
            peaceful mountain retreat, find a stay that feels right.
          </p>
        </div>

        <div className="hotels-grid">
          {stayCategories.map((category, index) => {
            const Icon = category.icon;

            return (
              <motion.article
                className="hotel-card"
                key={category.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
              >
                <div className="hotel-card-image">
                  <img src={category.image} alt={category.title} />
                  <div className="hotel-card-overlay" />

                  <span className="hotel-card-icon">
                    <Icon size={21} />
                  </span>
                </div>

                <div className="hotel-card-content">
                  <h3>{category.title}</h3>
                  <p>{category.description}</p>

                  <a
                    href="#hotel-enquiry"
                    onClick={(e) => {
                      e.preventDefault();
                      handleStayEnquiry(category.roomType);
                    }}
                  >
                    Explore Stays <ArrowRight size={16} />
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* HOTEL ENQUIRY */}
      <section
        className="hotels-enquiry"
        id="hotel-enquiry"
        ref={enquiryRef}
        style={{ scrollMarginTop: "110px" }}
      >
        <div className="hotels-enquiry-content">
          <span>YOUR COMFORT IS OUR PRIORITY</span>

          <h2>
            {roomType === "Luxury Hotel"
              ? "Find Your Perfect Luxury Stay."
              : `Explore Your ${roomType} Options.`}
          </h2>

          <p>
            Tell us where you are travelling and what kind of stay you prefer.
            Our team will assist you with your accommodation enquiry.
          </p>

          <div className="hotels-enquiry-note">
            <Sparkles size={19} />
            <span>Thoughtful stays. Memorable journeys.</span>
          </div>
        </div>

        <motion.form
          className="hotels-enquiry-form"
          onSubmit={handleEnquiry}
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3>
            {roomType === "Luxury Hotel"
              ? "Hotel Booking Enquiry"
              : `${roomType} Enquiry`}
          </h3>

          <p>
            Share a few details and our team will help you explore suitable
            accommodation options.
          </p>

          <div className="hotels-form-field">
            <label>Full Name</label>
            <div className="hotels-input-wrap">
              <User size={18} />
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

          <div className="hotels-form-field">
            <label>Email Address</label>
            <div className="hotels-input-wrap">
              <Mail size={18} />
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

          <div className="hotels-form-field">
            <label>Phone Number</label>
            <div className="hotels-input-wrap">
              <Phone size={18} />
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

          <div className="hotels-form-field">
            <label>Destination</label>
            <div className="hotels-input-wrap">
              <MapPin size={18} />
              <input
                type="text"
                placeholder="City or destination"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                maxLength={255}
                required
              />
            </div>
          </div>

          <div className="hotels-form-row">
            <div className="hotels-form-field">
              <label>Check-in</label>
              <div className="hotels-input-wrap">
                <CalendarDays size={18} />
                <input
                  type="date"
                  value={checkIn}
                  onChange={(e) => {
                    setCheckIn(e.target.value);
                    if (checkOut && checkOut <= e.target.value) {
                      setCheckOut("");
                    }
                  }}
                  min={new Date().toISOString().split("T")[0]}
                  required
                />
              </div>
            </div>

            <div className="hotels-form-field">
              <label>Check-out</label>
              <div className="hotels-input-wrap">
                <CalendarDays size={18} />
                <input
                  type="date"
                  value={checkOut}
                  onChange={(e) => setCheckOut(e.target.value)}
                  min={
                    checkIn
                      ? (() => {
                          const date = new Date(`${checkIn}T00:00:00`);
                          date.setDate(date.getDate() + 1);
                          return [
                            date.getFullYear(),
                            String(date.getMonth() + 1).padStart(2, "0"),
                            String(date.getDate()).padStart(2, "0"),
                          ].join("-");
                        })()
                      : new Date().toISOString().split("T")[0]
                  }
                  required
                />
              </div>
            </div>
          </div>

          <div className="hotels-form-field">
            <label>Guests</label>
            <div className="hotels-input-wrap">
              <Users size={18} />
              <select
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
              >
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((number) => (
                  <option key={number} value={number}>
                    {number} {number === 1 ? "Guest" : "Guests"}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="hotels-form-field">
            <label>Stay Preference</label>
            <select
              value={roomType}
              onChange={(e) => setRoomType(e.target.value)}
            >
              <option>Luxury Hotel</option>
              <option>Beach Resort</option>
              <option>Mountain Resort</option>
              <option>Family Stay</option>
              <option>Romantic Stay</option>
              <option>Boutique Hotel</option>
            </select>
          </div>

          <button
            type="submit"
            className="hotels-submit-btn"
            disabled={submitting}
          >
            {submitting ? "Submitting..." : "Send Booking Enquiry"}
            {!submitting && <ArrowRight size={18} />}
          </button>

          <p style={{ lineHeight: 1.7, margin: "4px 0 0" }}>
            No online payment required. Our team will contact you with
            suitable accommodation options.
          </p>

          {successMessage && (
            <div
              role="status"
              style={{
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
              Our team will contact you regarding your hotel enquiry.
            </div>
          )}

          {errorMessage && (
            <div
              role="alert"
              style={{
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

      {/* BENEFITS */}
      <section className="hotels-benefits">
        <div className="hotels-section-heading">
          <span>THE GLOBAL WINGS EXPERIENCE</span>
          <h2>Comfort at Every Destination.</h2>
        </div>

        <div className="hotels-benefits-grid">
          {benefits.map((benefit) => {
            const Icon = benefit.icon;

            return (
              <div className="hotel-benefit-item" key={benefit.title}>
                <div className="hotel-benefit-icon">
                  <Icon size={25} />
                </div>

                <h3>{benefit.title}</h3>
                <p>{benefit.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="hotels-cta">
        <span>MAKE YOURSELF AT HOME, ANYWHERE.</span>
        <h2>Every Great Journey Deserves a Great Stay.</h2>
        <p>
          Let us help you discover accommodation for your next adventure.
        </p>

        <a
          href="#hotel-enquiry"
          onClick={(e) => {
            e.preventDefault();
            scrollToEnquiry();
          }}
        >
          Find Your Perfect Stay <ArrowRight size={18} />
        </a>
      </section>
    </main>
  );
}

export default Hotels;
