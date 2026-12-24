
import { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  ArrowRight,
  Send,
  MessageCircle,
  Headphones,
  Globe2,
  Clock,
  CheckCircle,
  AlertCircle,
} from "lucide-react";

import { createContactEnquiry } from "../services/bookingApi";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    setSuccess(false);
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    setLoading(true);
    setSuccess(false);
    setError("");

    try {
      const result = await createContactEnquiry({
        name: formData.name.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        subject: formData.subject,
        message: formData.message.trim(),
      });

      setSuccess(true);

      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
      });

      console.log("Contact enquiry submitted:", result.enquiry_id);
    } catch (err) {
      setError(
        err.message || "Unable to submit your enquiry. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="contact-page">
      <section className="contact-hero">
        <div className="contact-hero-overlay" />

        <motion.div
          className="contact-hero-content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span>WE'RE HERE TO HELP</span>

          <h1>
            Let's Start a
            <em> Conversation.</em>
          </h1>

          <p>
            Have a question, planning a journey or looking for
            travel assistance? Our team would love to hear from you.
          </p>

          <a href="#contact-details">
            Get in Touch <ArrowRight size={18} />
          </a>
        </motion.div>

        <div className="contact-hero-bottom">
          GLOBAL WINGS VACATIONS
          <span>YOUR JOURNEY, OUR PASSION.</span>
        </div>
      </section>

      <section className="contact-main" id="contact-details">
        <div className="contact-info">
          <span className="contact-eyebrow">CONTACT OUR TEAM</span>

          <h2>
            We're Just
            <br />
            <em>a Message Away.</em>
          </h2>

          <p className="contact-description">
            Whether you need help with a booking, want to plan
            your next holiday or simply have a question, reach out
            to us. We're happy to assist.
          </p>

          <div className="contact-info-list">
            <a
              href="mailto:globalwingsvacations@gmail.com"
              className="contact-info-card"
            >
              <span className="contact-info-icon">
                <Mail size={22} />
              </span>
              <span>
                <small>EMAIL US</small>
                <strong>globalwingsvacations@gmail.com</strong>
              </span>
              <ArrowRight size={18} />
            </a>

            <div className="contact-info-card">
              <span className="contact-info-icon">
                <MessageCircle size={22} />
              </span>
              <span>
                <small>TRAVEL ENQUIRIES</small>
                <strong>Connect with our travel team</strong>
              </span>
            </div>

            <div className="contact-info-card">
              <span className="contact-info-icon">
                <Globe2 size={22} />
              </span>
              <span>
                <small>OUR SERVICES</small>
                <strong>Travel planning across destinations</strong>
              </span>
            </div>
          </div>

          <div className="contact-note">
            <Headphones size={22} />
            <div>
              <strong>Need travel assistance?</strong>
              <p>
                Send us your enquiry and our team will get back to you.
              </p>
            </div>
          </div>
        </div>

        <form
          className="contact-form"
          onSubmit={handleSubmit}
        >
          <span className="contact-eyebrow">SEND AN ENQUIRY</span>

          <h3>Tell Us How We Can Help.</h3>

          <p>
            Fill in the details below and share your requirements.
          </p>

          {success && (
            <div className="contact-success-message" role="status">
              <CheckCircle size={20} />
              <div>
                <strong>Enquiry submitted successfully!</strong>
                <p>
                  Thank you for contacting Global Wings Vacations.
                  Our team will get back to you shortly.
                </p>
              </div>
            </div>
          )}

          {error && (
            <div className="contact-error-message" role="alert">
              <AlertCircle size={19} />
              <span>{error}</span>
            </div>
          )}

          <div className="contact-form-row">
            <div className="contact-field">
              <label htmlFor="contact-name">Your Name *</label>
              <input
                id="contact-name"
                type="text"
                name="name"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={handleChange}
                minLength={2}
                maxLength={150}
                required
                disabled={loading}
              />
            </div>

            <div className="contact-field">
              <label htmlFor="contact-email">Email Address *</label>
              <input
                id="contact-email"
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                maxLength={255}
                required
                disabled={loading}
              />
            </div>
          </div>

          <div className="contact-form-row">
            <div className="contact-field">
              <label htmlFor="contact-phone">Phone Number</label>
              <input
                id="contact-phone"
                type="tel"
                name="phone"
                placeholder="Enter your phone number"
                value={formData.phone}
                onChange={handleChange}
                maxLength={30}
                disabled={loading}
              />
            </div>

            <div className="contact-field">
              <label htmlFor="contact-subject">Enquiry Subject *</label>
              <select
                id="contact-subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
                disabled={loading}
              >
                <option value="">Select a subject</option>
                <option value="Vehicle Rentals">Vehicle Rentals</option>
                <option value="Flight Booking">Flight Booking</option>
                <option value="Train Booking">Train Booking</option>
                <option value="Tour Packages">Tour Packages</option>
                <option value="Hotels & Resorts">Hotels & Resorts</option>
                <option value="Adventure Activities">Adventure Activities</option>
                <option value="Other Enquiry">Other Enquiry</option>
              </select>
            </div>
          </div>

          <div className="contact-field">
            <label htmlFor="contact-message">Your Message *</label>
            <textarea
              id="contact-message"
              name="message"
              rows="6"
              placeholder="Tell us about your requirements..."
              value={formData.message}
              onChange={handleChange}
              minLength={10}
              maxLength={5000}
              required
              disabled={loading}
            />
          </div>

          <button
            type="submit"
            className="contact-submit-btn"
            disabled={loading}
          >
            {loading ? (
              <>
                Submitting Your Enquiry...
                <Clock size={17} />
              </>
            ) : (
              <>
                Send Your Message <Send size={17} />
              </>
            )}
          </button>

          <small className="contact-form-note">
            Your enquiry will be securely submitted to our travel team.
          </small>
        </form>
      </section>

      <section className="contact-bottom">
        <div className="contact-bottom-icon">
          <Clock size={27} />
        </div>

        <h2>Every Great Journey Begins With a Conversation.</h2>

        <p>
          Tell us where you want to go. Let's make your next
          travel experience extraordinary.
        </p>

        <a href="mailto:globalwingsvacations@gmail.com">
          Email Our Team <ArrowRight size={18} />
        </a>
      </section>
    </main>
  );
}

export default Contact;
