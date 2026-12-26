
import { useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  CarFront,
  ArrowRight,
  CalendarDays,
  MapPin,
  Users,
} from "lucide-react";
import { createBooking } from "../services/bookingApi";

const vehicleCategories = [
  {
    title: "Cars",
    subtitle: "Comfortable journeys",
    description:
      "Explore cars for family holidays, business trips, airport transfers and comfortable long-distance journeys.",
    image:
      "https://www.garwarehitechfilms.com/front_assets/ppf/img/blog/Hyundai%20Creta.png",
    alt: "White Hyundai Creta SUV on a scenic road",
    types: ["Hatchback", "Sedan", "SUV", "Luxury Cars"],
  },
  {
    title: "Motorcycles",
    subtitle: "Freedom on two wheels",
    description:
      "Discover exciting motorcycle rental options for road trips, mountain routes and independent exploration.",
    image: "https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=900",
    alt: "Motorcycle ready for a journey",
    types: ["Street Bikes", "Touring Bikes", "Adventure Bikes"],
  },
  {
    title: "Scooty",
    subtitle: "Easy city exploration",
    description:
      "Enjoy convenient and flexible local travel with scooter rentals for sightseeing and everyday exploration.",
    image:
      "https://images.unsplash.com/photo-1746306216535-88c7ff69a2db?auto=format&fit=crop&w=900&q=80",
    alt: "Classic cream-colored Vespa scooter",
    types: ["Scooters", "Electric Scooters"],
  },
  {
    title: "Buses",
    subtitle: "Travel together",
    description:
      "Plan group journeys, family tours, corporate travel and special trips with suitable bus rental options.",
    image: "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?w=900",
    alt: "Passenger bus",
    types: ["Mini Bus", "Tempo Traveller", "Luxury Bus"],
  },
];

const getTodayDate = () => {
  const today = new Date();
  today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
  return today.toISOString().split("T")[0];
};

function Rentals() {
  const enquiryRef = useRef(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [category, setCategory] = useState("");
  const [vehicleType, setVehicleType] = useState("");
  const [pickupLocation, setPickupLocation] = useState("");
  const [pickupDate, setPickupDate] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [numberOfVehicles, setNumberOfVehicles] = useState("1");

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [bookingReference, setBookingReference] = useState("");
  const [error, setError] = useState("");

  const selectedCategory = vehicleCategories.find(
    (vehicle) => vehicle.title === category
  );

  // Smoothly scroll to the rental enquiry form.
  const scrollToEnquiry = () => {
    enquiryRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const handleCategoryChange = (value) => {
    setCategory(value);
    setVehicleType("");
  };

  // Select a vehicle category and open the enquiry form.
  const handleVehicleEnquiry = (vehicleTitle) => {
    handleCategoryChange(vehicleTitle);
    setSuccess("");
    setBookingReference("");
    setError("");

    window.setTimeout(() => {
      scrollToEnquiry();
    }, 150);
  };

  const handleEnquiry = async (e) => {
    e.preventDefault();

    if (returnDate < pickupDate) {
      setError("Return date cannot be before pickup date.");
      return;
    }

    setLoading(true);
    setSuccess("");
    setBookingReference("");
    setError("");

    try {
      const result = await createBooking({
        customer_name: name.trim(),
        customer_email: email.trim(),
        customer_phone: phone.trim(),
        service_type: "vehicle_rental",
        travel_from: pickupLocation.trim(),
        travel_date: pickupDate,
        return_date: returnDate,
        passengers: Number(numberOfVehicles),
        service_details: {
          vehicle_category: category,
          vehicle_type: vehicleType,
          number_of_vehicles: Number(numberOfVehicles),
        },
      });

      setSuccess(
        result.message ||
          "Your vehicle rental enquiry was submitted successfully!"
      );

      setBookingReference(result.booking_reference);

      setName("");
      setEmail("");
      setPhone("");
      setCategory("");
      setVehicleType("");
      setPickupLocation("");
      setPickupDate("");
      setReturnDate("");
      setNumberOfVehicles("1");
    } catch (err) {
      setError(
        err.message || "Unable to submit your enquiry. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="rentals-page">
      {/* HERO SECTION */}
      <section className="rentals-hero">
        <div className="rentals-hero-overlay" />

        <motion.div
          className="rentals-hero-content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="rentals-eyebrow">
            <CarFront size={17} />
            TRAVEL YOUR WAY
          </span>

          <h1>
            Find Your Ride.
            <span> Begin Your Journey.</span>
          </h1>

          <p>
            From city rides to unforgettable road trips, discover convenient
            vehicle rental options for every kind of journey.
          </p>

          <a href="#vehicle-categories" className="rentals-hero-btn">
            Explore Vehicles <ArrowRight size={18} />
          </a>
        </motion.div>

        <div className="rentals-hero-bottom">
          <span>GLOBAL WINGS VACATIONS</span>
          <span>EXPLORE BEYOND BOUNDARIES.</span>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="rentals-intro">
        <span className="rentals-section-tag">YOUR JOURNEY, YOUR CHOICE</span>

        <h2>
          The Right Vehicle for
          <span> Every Adventure.</span>
        </h2>

        <p>
          Whether you are travelling alone, with family or with a group, explore
          vehicle options that match your travel plans and comfort.
        </p>
      </section>

      {/* VEHICLE CATEGORIES */}
      <section className="rentals-categories" id="vehicle-categories">
        <div className="rentals-category-heading">
          <div>
            <span className="rentals-section-tag">EXPLORE OUR FLEET</span>
            <h2>Choose Your Ride</h2>
          </div>

          <p>
            Explore different vehicle categories and find the right option for
            your next trip.
          </p>
        </div>

        <div className="rentals-grid">
          {vehicleCategories.map((vehicle, index) => (
            <motion.article
              className="rental-card"
              key={vehicle.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="rental-card-image">
                <img src={vehicle.image} alt={vehicle.alt} loading="lazy" />
              </div>

              <div className="rental-card-content">
                <span className="rental-card-subtitle">{vehicle.subtitle}</span>

                <h3>{vehicle.title}</h3>

                <p>{vehicle.description}</p>

                <div className="rental-types">
                  {vehicle.types.map((type) => (
                    <span key={type}>{type}</span>
                  ))}
                </div>

                <a
                  className="rental-card-link"
                  href="#rental-enquiry"
                  onClick={() => handleVehicleEnquiry(vehicle.title)}
                >
                  Enquire Now <ArrowRight size={17} />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* RENTAL BOOKING FORM */}
      <section
        className="rentals-enquiry"
        id="rental-enquiry"
        ref={enquiryRef}
        style={{ scrollMarginTop: "110px" }}
      >
        <div className="rentals-enquiry-content">
          <span>LET'S PLAN YOUR JOURNEY</span>

          <h2>
            {category
              ? `Enquire About ${category}`
              : "Your Perfect Ride Starts Here."}
          </h2>

          <p>
            Share your vehicle requirements and travel details. Our team will
            contact you with suitable rental options. Fill in the form to get
            started.
          </p>
        </div>

        <form className="rentals-form" onSubmit={handleEnquiry}>
          <h3>
            {category ? `Book Your ${category}` : "Book Your Vehicle"}
          </h3>

          <p>
            {category
              ? `You selected ${category}. Complete the details below to send your enquiry.`
              : "Select your preferred vehicle and share a few details to get started."}
          </p>

          <div className="rentals-form-field">
            <label htmlFor="rental-name">Your Name</label>
            <input
              id="rental-name"
              type="text"
              placeholder="Enter your full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              minLength="2"
              maxLength="150"
              required
            />
          </div>

          <div className="rentals-form-field">
            <label htmlFor="rental-email">Email Address</label>
            <input
              id="rental-email"
              type="email"
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="rentals-form-field">
            <label htmlFor="rental-phone">Phone Number</label>
            <input
              id="rental-phone"
              type="tel"
              placeholder="Enter your phone number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              minLength="7"
              maxLength="30"
              required
            />
          </div>

          <div className="rentals-form-field">
            <label htmlFor="rental-category">Vehicle Category</label>
            <select
              id="rental-category"
              value={category}
              onChange={(e) => handleCategoryChange(e.target.value)}
              required
            >
              <option value="">Select vehicle category</option>
              {vehicleCategories.map((vehicle) => (
                <option key={vehicle.title} value={vehicle.title}>
                  {vehicle.title}
                </option>
              ))}
            </select>
          </div>

          <div className="rentals-form-field">
            <label htmlFor="rental-type">Vehicle Type</label>
            <select
              id="rental-type"
              value={vehicleType}
              onChange={(e) => setVehicleType(e.target.value)}
              disabled={!selectedCategory}
              required
            >
              <option value="">
                {selectedCategory
                  ? "Select vehicle type"
                  : "Select category first"}
              </option>
              {selectedCategory?.types.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>

          <div className="rentals-form-field">
            <label htmlFor="rental-pickup-location">Pickup Location</label>
            <div className="rentals-input-wrap">
              <MapPin size={18} />
              <input
                id="rental-pickup-location"
                type="text"
                placeholder="Enter pickup location"
                value={pickupLocation}
                onChange={(e) => setPickupLocation(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="rentals-form-row">
            <div className="rentals-form-field">
              <label htmlFor="rental-pickup-date">Pickup Date</label>
              <div className="rentals-input-wrap">
                <CalendarDays size={18} />
                <input
                  id="rental-pickup-date"
                  type="date"
                  min={getTodayDate()}
                  value={pickupDate}
                  onChange={(e) => {
                    setPickupDate(e.target.value);
                    if (returnDate && returnDate < e.target.value) {
                      setReturnDate("");
                    }
                  }}
                  required
                />
              </div>
            </div>

            <div className="rentals-form-field">
              <label htmlFor="rental-return-date">Return Date</label>
              <div className="rentals-input-wrap">
                <CalendarDays size={18} />
                <input
                  id="rental-return-date"
                  type="date"
                  min={pickupDate || getTodayDate()}
                  value={returnDate}
                  onChange={(e) => setReturnDate(e.target.value)}
                  required
                />
              </div>
            </div>
          </div>

          <div className="rentals-form-field">
            <label htmlFor="rental-quantity">Number of Vehicles</label>
            <div className="rentals-input-wrap">
              <CarFront size={18} />
              <input
                id="rental-quantity"
                type="number"
                min="1"
                max="100"
                value={numberOfVehicles}
                onChange={(e) => setNumberOfVehicles(e.target.value)}
                required
              />
            </div>
          </div>

          {success && (
            <div className="rentals-success-message" role="status">
              <strong>{success}</strong>
              {bookingReference && (
                <p>
                  Your booking reference: <strong>{bookingReference}</strong>
                </p>
              )}
              <p>
                Our team will contact you regarding your vehicle rental enquiry.
              </p>
            </div>
          )}

          {error && (
            <div className="rentals-error-message" role="alert">
              {error}
            </div>
          )}

          <button
            type="submit"
            className="rentals-submit-btn"
            disabled={loading}
          >
            {loading ? "Submitting..." : "Send Rental Enquiry"}
            {!loading && <ArrowRight size={18} />}
          </button>

          <small>
            No payment required. Our team will contact you with details.
          </small>
        </form>
      </section>

      {/* WHY CHOOSE US */}
      <section className="rentals-benefits">
        <div className="rentals-benefits-heading">
          <span className="rentals-section-tag">TRAVEL WITH CONFIDENCE</span>

          <h2>Why Choose Global Wings?</h2>

          <p>
            We make vehicle rental enquiries simple, convenient and centred
            around your travel requirements.
          </p>
        </div>

        <div className="rentals-benefits-grid">
          <div className="rentals-benefit">
            <span>01</span>
            <h3>Multiple Choices</h3>
            <p>Explore cars, motorcycles, scooters and buses in one place.</p>
          </div>

          <div className="rentals-benefit">
            <span>02</span>
            <h3>Personal Assistance</h3>
            <p>
              Get assistance in choosing a vehicle for your travel requirements.
            </p>
          </div>

          <div className="rentals-benefit">
            <span>03</span>
            <h3>Simple Enquiries</h3>
            <p>
              Share your requirements and connect with our team for further
              details.
            </p>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="rentals-cta">
        <span>YOUR NEXT JOURNEY STARTS HERE</span>

        <h2>Let's Find Your Perfect Ride.</h2>

        <p>
          Tell us about your travel plans. Our team will help you explore
          suitable vehicle options.
        </p>

        <a
          href="#rental-enquiry"
          onClick={() => {
            setSuccess("");
            setBookingReference("");
            setError("");
            window.setTimeout(scrollToEnquiry, 150);
          }}
        >
          Send Your Enquiry <ArrowRight size={18} />
        </a>
      </section>
    </main>
  );
}

export default Rentals;
