import { useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  Mountain,
  Waves,
  TentTree,
  Wind,
  ArrowRight,
  CalendarDays,
  MapPin,
  Users,
  ShieldCheck,
  Headphones,
  Sparkles,
  Compass,
} from "lucide-react";
import { createBooking } from "../services/bookingApi";

const adventureExperiences = [
  {
    title: "River Rafting",
    subtitle: "Ride the wild rapids",
    description:
      "Experience thrilling river rapids and unforgettable moments surrounded by beautiful landscapes.",
    location: "Rishikesh, India",
    icon: Waves,
    image:
      "https://images.unsplash.com/photo-1530866495561-507c9faab2ed?auto=format&fit=crop&w=1000&q=85",
    alt: "River rafting adventure on a mountain river",
  },
  {
    title: "Bungee Jumping",
    subtitle: "Take the ultimate leap",
    description:
      "Feel the adrenaline rush as you take an exciting leap into an unforgettable adventure.",
    location: "Rishikesh, India",
    icon: Wind,
    image:
      "https://images.pexels.com/photos/26811614/pexels-photo-26811614.jpeg?auto=compress&cs=tinysrgb&w=1200",
    alt: "Person bungee jumping from a high platform over a green canyon",
  },
  {
    title: "Trekking & Hiking",
    subtitle: "Discover the mountains",
    description:
      "Explore scenic mountain trails, peaceful valleys and breathtaking natural viewpoints.",
    location: "Himalayas, India",
    icon: Mountain,
    image:
      "https://images.unsplash.com/photo-1551632811-561732d1e306?auto=format&fit=crop&w=1000&q=85",
    alt: "Hikers exploring a beautiful mountain trail",
  },
  {
    title: "Camping",
    subtitle: "Sleep under the stars",
    description:
      "Enjoy peaceful nights in nature with beautiful campsites and memorable outdoor experiences.",
    location: "India",
    icon: TentTree,
    image:
      "https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?auto=format&fit=crop&w=1000&q=85",
    alt: "Outdoor camping tent surrounded by nature",
  },
  {
    title: "Paragliding",
    subtitle: "See the world from above",
    description:
      "Fly above stunning landscapes and enjoy a completely different perspective of nature.",
    location: "India",
    icon: Wind,
    image:
      "https://static.wixstatic.com/media/nsplsh_f13c3b34079b463cb74ce5fb283afc5a~mv2.jpg/v1/fill/w_6000%2Ch_4000%2Cal_c%2Cq_90/Image%20by%20Arun%20Kashyap.jpg",
    alt: "Paragliding over the green Himalayan valley at Bir Billing",
  },
  {
    title: "Mountain Adventures",
    subtitle: "Go beyond the ordinary",
    description:
      "Discover exciting outdoor experiences and make your next journey truly unforgettable.",
    location: "Himalayas, India",
    icon: Compass,
    image:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1000&q=85",
    alt: "Beautiful mountain peaks in the Himalayas",
  },
];

const adventureBenefits = [
  {
    icon: ShieldCheck,
    title: "Safety First",
    description: "Safety-focused experiences with professional guidance.",
  },
  {
    icon: Users,
    title: "Expert Guidance",
    description: "Enjoy your adventures with experienced professionals.",
  },
  {
    icon: Headphones,
    title: "Personal Assistance",
    description: "Support to help plan your adventure journey.",
  },
  {
    icon: Sparkles,
    title: "Memorable Experiences",
    description: "Discover experiences worth remembering.",
  },
];

const getTodayDate = () => {
  const today = new Date();
  today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
  return today.toISOString().split("T")[0];
};

function Adventures() {
  const enquiryRef = useRef(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [destination, setDestination] = useState("");
  const [activity, setActivity] = useState("");
  const [travelDate, setTravelDate] = useState("");
  const [travellers, setTravellers] = useState("2");

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [bookingReference, setBookingReference] = useState("");
  const [error, setError] = useState("");

  const scrollToEnquiry = () => {
    enquiryRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const handleActivityChange = (selectedActivity) => {
    const selected = adventureExperiences.find(
      (item) => item.title === selectedActivity
    );

    setActivity(selectedActivity);
    setDestination(selected?.location || "");
  };

  const handleAdventureEnquiry = (selectedActivity) => {
    handleActivityChange(selectedActivity);
    setSuccess("");
    setBookingReference("");
    setError("");

    setTimeout(() => {
      scrollToEnquiry();
    }, 150);
  };

  const handleEnquiry = async (e) => {
    e.preventDefault();

    setLoading(true);
    setSuccess("");
    setBookingReference("");
    setError("");

    try {
      const result = await createBooking({
        customer_name: name.trim(),
        customer_email: email.trim(),
        customer_phone: phone.trim(),
        service_type: "adventure",
        travel_to: destination.trim(),
        travel_date: travelDate,
        passengers: Number(travellers),
        service_details: {
          activity,
        },
      });

      setSuccess(
        result.message ||
          "Your adventure booking request was submitted successfully!"
      );

      setBookingReference(result.booking_reference);

      setName("");
      setEmail("");
      setPhone("");
      setDestination("");
      setActivity("");
      setTravelDate("");
      setTravellers("2");
    } catch (err) {
      setError(
        err.message || "Unable to submit your enquiry. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="adventures-page">
      <section className="adventures-hero">
        <div className="adventures-hero-overlay" />

        <motion.div
          className="adventures-hero-content"
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="adventures-eyebrow">
            ADVENTURE · EXPLORE · EXPERIENCE
          </span>

          <h1>
            Find Your Next
            <span> Great Adventure.</span>
          </h1>

          <p>
            Step outside your comfort zone, discover extraordinary destinations
            and create memories that last a lifetime.
          </p>

          <a href="#adventure-experiences" className="adventures-hero-btn">
            Explore Adventures <ArrowRight size={18} />
          </a>
        </motion.div>

        <div className="adventures-hero-bottom">
          <span>YOUR JOURNEY, YOUR ADVENTURE.</span>
          <span>DISCOVER THE EXTRAORDINARY</span>
        </div>
      </section>

      <section className="adventures-intro" id="adventure-experiences">
        <div className="adventures-section-heading">
          <span>MAKE EVERY MOMENT COUNT</span>
          <h2>
            Adventures That
            <br />
            <em>Move Your Soul.</em>
          </h2>
          <p>
            From exciting water activities to peaceful mountain escapes, find an
            experience that inspires your adventurous side.
          </p>
        </div>

        <div className="adventures-grid">
          {adventureExperiences.map((adventure, index) => {
            const Icon = adventure.icon;

            return (
              <motion.article
                className="adventure-card"
                key={adventure.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
              >
                <div className="adventure-card-image">
                  <img src={adventure.image} alt={adventure.alt} />
                  <span className="adventure-card-icon">
                    <Icon size={21} />
                  </span>
                </div>

                <div className="adventure-card-content">
                  <span className="adventure-card-subtitle">
                    {adventure.subtitle}
                  </span>

                  <h3>{adventure.title}</h3>

                  <p>{adventure.description}</p>

                  <div className="adventure-card-location">
                    <MapPin size={15} />
                    {adventure.location}
                  </div>

                  <a
                    href="#adventure-enquiry"
                    className="adventure-card-link"
                    onClick={(e) => {
                      e.preventDefault();
                      handleAdventureEnquiry(adventure.title);
                    }}
                  >
                    Enquire Now <ArrowRight size={16} />
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>

      <section
        className="adventures-enquiry"
        id="adventure-enquiry"
        ref={enquiryRef}
        style={{ scrollMarginTop: "110px" }}
      >
        <div className="adventures-enquiry-content">
          <span>LET'S PLAN YOUR EXPERIENCE</span>
          <h2>
            {activity
              ? `Plan Your ${activity}`
              : "Your Next Adventure"}
            <br />
            Starts Here.
          </h2>
          <p>
            {activity
              ? `Tell us about your ${activity.toLowerCase()} plans. Our team will help you organise your experience.`
              : "Tell us what kind of adventure you are looking for. Our team will help you plan your experience."}
          </p>
        </div>

        <form className="adventures-form" onSubmit={handleEnquiry}>
          <h3>
            {activity ? `${activity} Enquiry` : "Plan Your Adventure"}
          </h3>
          <p>
            Fill in your details and our team will help you plan your adventure.
          </p>

          <div className="adventures-form-field">
            <label htmlFor="adventure-name">Your Name</label>
            <input
              id="adventure-name"
              type="text"
              placeholder="Enter your full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              minLength="2"
              maxLength="150"
              required
            />
          </div>

          <div className="adventures-form-field">
            <label htmlFor="adventure-email">Email Address</label>
            <input
              id="adventure-email"
              type="email"
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="adventures-form-field">
            <label htmlFor="adventure-phone">Phone Number</label>
            <input
              id="adventure-phone"
              type="tel"
              placeholder="Enter your phone number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              minLength="7"
              maxLength="30"
              required
            />
          </div>

          <div className="adventures-form-field">
            <label htmlFor="adventure-activity">Adventure Activity</label>
            <select
              id="adventure-activity"
              value={activity}
              onChange={(e) => handleActivityChange(e.target.value)}
              required
            >
              <option value="">Select an activity</option>
              {adventureExperiences.map((item) => (
                <option key={item.title} value={item.title}>
                  {item.title}
                </option>
              ))}
            </select>
          </div>

          <div className="adventures-form-field">
            <label htmlFor="adventure-destination">Destination</label>
            <div className="adventures-input-wrap">
              <MapPin size={18} />
              <input
                id="adventure-destination"
                type="text"
                placeholder="Where would you like to go?"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="adventures-form-row">
            <div className="adventures-form-field">
              <label htmlFor="adventure-date">Preferred Date</label>
              <div className="adventures-input-wrap">
                <CalendarDays size={18} />
                <input
                  id="adventure-date"
                  type="date"
                  min={getTodayDate()}
                  value={travelDate}
                  onChange={(e) => setTravelDate(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="adventures-form-field">
              <label htmlFor="adventure-travellers">Travellers</label>
              <div className="adventures-input-wrap">
                <Users size={18} />
                <input
                  id="adventure-travellers"
                  type="number"
                  min="1"
                  max="50"
                  value={travellers}
                  onChange={(e) => setTravellers(e.target.value)}
                  required
                />
              </div>
            </div>
          </div>

          {success && (
            <div className="adventures-success-message" role="status">
              <strong>{success}</strong>
              {bookingReference && (
                <p>
                  Your booking reference: <strong>{bookingReference}</strong>
                </p>
              )}
              <p>
                Our team will contact you regarding your adventure enquiry.
              </p>
            </div>
          )}

          {error && (
            <div className="adventures-error-message" role="alert">
              {error}
            </div>
          )}

          <button
            type="submit"
            className="adventures-submit-btn"
            disabled={loading}
          >
            {loading ? "Submitting..." : "Send Adventure Enquiry"}
            {!loading && <ArrowRight size={18} />}
          </button>

          <small>
            No payment required. Our team will contact you with details.
          </small>
        </form>
      </section>

      <section className="adventures-benefits">
        <div className="adventures-section-heading">
          <span>WHY TRAVEL WITH US</span>
          <h2>
            Adventure With
            <br />
            <em>Confidence.</em>
          </h2>
        </div>

        <div className="adventures-benefits-grid">
          {adventureBenefits.map((benefit, index) => {
            const Icon = benefit.icon;

            return (
              <motion.div
                className="adventure-benefit-card"
                key={benefit.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.1 }}
              >
                <Icon size={27} />
                <h3>{benefit.title}</h3>
                <p>{benefit.description}</p>
              </motion.div>
            );
          })}
        </div>
      </section>

      <section className="adventures-cta">
        <span>THE WORLD IS WAITING</span>
        <h2>Make Your Next Journey Extraordinary.</h2>
        <p>
          Explore new places, embrace new experiences and make every journey
          count.
        </p>
        <a
          href="#adventure-enquiry"
          onClick={(e) => {
            e.preventDefault();
            scrollToEnquiry();
          }}
        >
          Plan Your Adventure <ArrowRight size={18} />
        </a>
      </section>
    </main>
  );
}

export default Adventures;