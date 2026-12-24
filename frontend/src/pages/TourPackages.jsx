
import { useState } from "react";
import { motion } from "framer-motion";
import {
  MapPin,
  CalendarDays,
  Users,
  ArrowRight,
  Globe2,
  Heart,
  Mountain,
  Compass,
  ShieldCheck,
  Headphones,
  Sparkles,
  User,
  Mail,
  Phone,
} from "lucide-react";
import { createBooking } from "../services/bookingApi";

const tourCategories = [
  {
    icon: MapPin,
    title: "Domestic Holidays",
    description:
      "Discover India's beautiful destinations, rich culture and unforgettable experiences.",
    image:
      "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=1000&q=85",
  },
  {
    icon: Globe2,
    title: "International Tours",
    description:
      "Explore breathtaking destinations and experience the beauty of the world.",
    image:
      "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&w=1000&q=85",
  },
  {
    icon: Mountain,
    title: "Adventure Holidays",
    description:
      "Add excitement to your journey with thrilling outdoor adventures and nature escapes.",
    image:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1000&q=85",
  },
  {
    icon: Heart,
    title: "Honeymoon Getaways",
    description:
      "Celebrate special moments with romantic escapes and beautiful destinations.",
    image:
      "https://images.unsplash.com/photo-1533104816931-20fa691ff6ca?auto=format&fit=crop&w=1000&q=85",
  },
  {
    icon: Users,
    title: "Family Vacations",
    description:
      "Create lasting memories with thoughtfully planned family holidays.",
    image:
      "https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=1000&q=85",
  },
  {
    icon: Compass,
    title: "Customised Tours",
    description:
      "Your travel style, your destinations and a journey planned around you.",
    image:
      "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1000&q=85",
  },
];

const reasons = [
  {
    icon: ShieldCheck,
    title: "Trusted Travel Assistance",
    description:
      "Travel with confidence with our dedicated planning and booking support.",
  },
  {
    icon: Sparkles,
    title: "Personalised Experiences",
    description:
      "Every journey can be tailored to your interests and travel preferences.",
  },
  {
    icon: Headphones,
    title: "Dedicated Support",
    description:
      "Our team is here to assist you throughout your travel planning.",
  },
];

function TourPackages() {
  const [destination, setDestination] = useState("");
  const [travelDate, setTravelDate] = useState("");
  const [travellers, setTravellers] = useState("2");
  const [packageType, setPackageType] = useState("Domestic Holiday");

  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [bookingReference, setBookingReference] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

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
        service_type: "tour_package",
        travel_to: destination.trim(),
        travel_date: travelDate,
        passengers: Number(travellers),
        service_details: {
          package_type: packageType,
        },
      };

      const result = await createBooking(bookingData);

      setSuccessMessage(result.message);
      setBookingReference(result.booking_reference);

      setDestination("");
      setTravelDate("");
      setTravellers("2");
      setPackageType("Domestic Holiday");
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
    <main className="tour-packages-page">
      <section className="tour-packages-hero">
        <div className="tour-packages-hero-overlay" />

        <motion.div
          className="tour-packages-hero-content"
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="tour-packages-eyebrow">
            DISCOVER · EXPERIENCE · REMEMBER
          </span>

          <h1>
            Your Journey.
            <br />
            Your <span>Story.</span>
          </h1>

          <p>
            From breathtaking landscapes to extraordinary international
            escapes, discover journeys that stay with you forever.
          </p>

          <a href="#explore-packages" className="tour-packages-hero-btn">
            Explore Our Packages <ArrowRight size={18} />
          </a>
        </motion.div>

        <div className="tour-packages-hero-caption">
          <span>EXPLORE BEYOND BOUNDARIES.</span>
        </div>
      </section>

      <section className="tour-packages-intro" id="explore-packages">
        <div className="tour-packages-section-heading">
          <span>FIND YOUR PERFECT ESCAPE</span>
          <h2>Journeys Made for Every Traveller.</h2>
          <p>
            Whether you dream of mountain adventures, romantic escapes or
            discovering new countries, we help bring your travel dreams to life.
          </p>
        </div>

        <div className="tour-packages-grid">
          {tourCategories.map((category, index) => {
            const Icon = category.icon;

            return (
              <motion.article
                className="tour-package-card"
                key={category.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
              >
                <div className="tour-package-image">
                  <img src={category.image} alt={category.title} />
                  <div className="tour-package-image-overlay" />
                  <span className="tour-package-icon">
                    <Icon size={21} />
                  </span>
                </div>

                <div className="tour-package-content">
                  <h3>{category.title}</h3>
                  <p>{category.description}</p>

                  <a href="#tour-enquiry">
                    Plan This Journey <ArrowRight size={16} />
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>

      <section className="tour-packages-enquiry" id="tour-enquiry">
        <div className="tour-enquiry-content">
          <span>LET'S PLAN SOMETHING SPECIAL</span>
          <h2>Where Would You Like to Go?</h2>
          <p>
            Share your travel preferences and let our team help you plan
            your next unforgettable holiday.
          </p>

          <div className="tour-enquiry-note">
            <Sparkles size={19} />
            <span>Every great journey begins with an idea.</span>
          </div>
        </div>

        <motion.form
          className="tour-enquiry-form"
          onSubmit={handleEnquiry}
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3>Plan Your Trip</h3>
          <p>Tell us a little about your dream holiday.</p>

          <div className="tour-enquiry-field">
            <label>Full Name</label>
            <div className="tour-enquiry-input">
              <User size={18} />
              <input
                type="text"
                placeholder="Enter your full name"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                minLength={2}
                maxLength={150}
                required
              />
            </div>
          </div>

          <div className="tour-enquiry-field">
            <label>Email Address</label>
            <div className="tour-enquiry-input">
              <Mail size={18} />
              <input
                type="email"
                placeholder="Enter your email address"
                value={customerEmail}
                onChange={(e) => setCustomerEmail(e.target.value)}
                maxLength={255}
                required
              />
            </div>
          </div>

          <div className="tour-enquiry-field">
            <label>Phone Number</label>
            <div className="tour-enquiry-input">
              <Phone size={18} />
              <input
                type="tel"
                placeholder="Enter your phone number"
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
                minLength={7}
                maxLength={30}
                required
              />
            </div>
          </div>

          <div className="tour-enquiry-field">
            <label>Destination</label>
            <div className="tour-enquiry-input">
              <MapPin size={18} />
              <input
                type="text"
                placeholder="Where do you want to go?"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                maxLength={255}
                required
              />
            </div>
          </div>

          <div className="tour-enquiry-field">
            <label>Travel Date</label>
            <div className="tour-enquiry-input">
              <CalendarDays size={18} />
              <input
                type="date"
                value={travelDate}
                onChange={(e) => setTravelDate(e.target.value)}
                min={new Date().toISOString().split("T")[0]}
                required
              />
            </div>
          </div>

          <div className="tour-enquiry-field">
            <label>Package Type</label>
            <select
              value={packageType}
              onChange={(e) => setPackageType(e.target.value)}
            >
              <option>Domestic Holiday</option>
              <option>International Tour</option>
              <option>Adventure Holiday</option>
              <option>Honeymoon Getaway</option>
              <option>Family Vacation</option>
              <option>Customised Tour</option>
            </select>
          </div>

          <div className="tour-enquiry-field">
            <label>Number of Travellers</label>
            <div className="tour-enquiry-input">
              <Users size={18} />
              <select
                value={travellers}
                onChange={(e) => setTravellers(e.target.value)}
              >
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((number) => (
                  <option key={number} value={number}>
                    {number} {number === 1 ? "Traveller" : "Travellers"}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <button
            type="submit"
            className="tour-enquiry-submit"
            disabled={submitting}
          >
            {submitting ? "Submitting..." : "Send Travel Enquiry"}
            {!submitting && <ArrowRight size={18} />}
          </button>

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
              Our team will contact you regarding your tour package enquiry.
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

      <section className="tour-packages-reasons">
        <div className="tour-packages-section-heading">
          <span>THE GLOBAL WINGS EXPERIENCE</span>
          <h2>More Than Just a Holiday.</h2>
          <p>
            We believe every journey should be memorable, comfortable and
            thoughtfully planned.
          </p>
        </div>

        <div className="tour-reasons-grid">
          {reasons.map((reason) => {
            const Icon = reason.icon;

            return (
              <div className="tour-reason-item" key={reason.title}>
                <div className="tour-reason-icon">
                  <Icon size={25} />
                </div>
                <h3>{reason.title}</h3>
                <p>{reason.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="tour-packages-cta">
        <span>YOUR NEXT ADVENTURE AWAITS</span>
        <h2>Let's Make Your Travel Dreams Real.</h2>
        <p>
          The world is full of beautiful places. Let's discover your next one.
        </p>
        <a href="mailto:globalwingsvacations@gmail.com">
          Talk to Our Travel Team <ArrowRight size={18} />
        </a>
      </section>
    </main>
  );
}

export default TourPackages;
