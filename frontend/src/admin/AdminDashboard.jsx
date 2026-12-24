import AdminContactEnquiries from "./AdminContactEnquiries";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Plane,
  RefreshCw,
  LogOut,
  Search,
  CalendarDays,
  Users,
  Mail,
  Phone,
  MapPin,
  CheckCircle2,
  XCircle,
  Clock3,
  FileText,
  Send,
  X,
  LayoutDashboard,
  ChevronDown,
  Menu,
} from "lucide-react";

import "./AdminDashboard.css";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

const filters = ["all", "pending", "accepted", "rejected", "quoted"];

const statusColors = {
  pending: "pending",
  accepted: "accepted",
  rejected: "rejected",
  quoted: "quoted",
};

function formatDate(value) {
  if (!value) return "Not specified";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "Not specified";

  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function formatService(value) {
  if (!value) return "Booking";

  return value
    .replaceAll("_", " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function AdminDashboard() {
  const navigate = useNavigate();

  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("all");
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [actionLoading, setActionLoading] = useState(false);
  const [notification, setNotification] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("bookings");
  const [notes, setNotes] = useState("");
  const [showQuoteForm, setShowQuoteForm] = useState(false);
  const [quoteAmount, setQuoteAmount] = useState("");
  const [quoteDescription, setQuoteDescription] = useState("");
  const [quoteValidUntil, setQuoteValidUntil] = useState("");

  const token = localStorage.getItem("gwv_admin_token");

  const logout = useCallback(() => {
    localStorage.removeItem("gwv_admin_token");
    navigate("/admin/login");
  }, [navigate]);

  const fetchBookings = useCallback(
    async (isRefresh = false) => {
      const savedToken = localStorage.getItem("gwv_admin_token");

      if (!savedToken) {
        navigate("/admin/login");
        return;
      }

      if (isRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }

      setError("");

      try {
        const response = await fetch(`${API_BASE_URL}/api/admin/bookings`, {
          headers: {
            Authorization: `Bearer ${savedToken}`,
          },
        });

        const data = await response.json();

        if (response.status === 401 || response.status === 403) {
          localStorage.removeItem("gwv_admin_token");
          navigate("/admin/login");
          return;
        }

        if (!response.ok || !data.success) {
          throw new Error(data.message || "Unable to load bookings.");
        }

        setBookings(Array.isArray(data.bookings) ? data.bookings : []);
      } catch (err) {
        setError(err.message || "Unable to connect to server.");
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [navigate],
  );

  useEffect(() => {
    fetchBookings();
  }, [fetchBookings]);

  const stats = useMemo(
    () => ({
      total: bookings.length,
      pending: bookings.filter((item) => item.status === "pending").length,
      accepted: bookings.filter((item) => item.status === "accepted").length,
      rejected: bookings.filter((item) => item.status === "rejected").length,
      quoted: bookings.filter((item) => item.status === "quoted").length,
    }),
    [bookings],
  );

  const filteredBookings = useMemo(() => {
    const query = search.trim().toLowerCase();

    return bookings.filter((booking) => {
      const matchesFilter =
        activeFilter === "all" || booking.status === activeFilter;

      const matchesSearch =
        !query ||
        [
          booking.booking_reference,
          booking.customer_name,
          booking.customer_email,
          booking.customer_phone,
          booking.travel_to,
        ].some((value) =>
          String(value || "")
            .toLowerCase()
            .includes(query),
        );

      return matchesFilter && matchesSearch;
    });
  }, [bookings, activeFilter, search]);

  const showNotification = (message) => {
    setNotification(message);
    window.setTimeout(() => setNotification(""), 4000);
  };

  const closeDetails = () => {
    setSelectedBooking(null);
    setNotes("");
    setShowQuoteForm(false);
    setQuoteAmount("");
    setQuoteDescription("");
    setQuoteValidUntil("");
  };

  const updateStatus = async (status) => {
    if (!selectedBooking) return;

    const action = status === "accepted" ? "accept" : "reject";

    if (!window.confirm(`Are you sure you want to ${action} this booking?`)) {
      return;
    }

    setActionLoading(true);

    try {
      const response = await fetch(
        `${API_BASE_URL}/api/admin/bookings/${selectedBooking.id}/status`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            status,
            admin_notes: notes.trim() || undefined,
          }),
        },
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to update booking.");
      }

      showNotification(`Booking ${status} successfully.`);
      closeDetails();
      await fetchBookings(true);
    } catch (err) {
      showNotification(err.message || "Something went wrong.");
    } finally {
      setActionLoading(false);
    }
  };

  const submitQuote = async (e) => {
    e.preventDefault();

    if (!selectedBooking) return;

    const amount = Number(quoteAmount);

    if (!Number.isFinite(amount) || amount <= 0) {
      showNotification("Please enter a valid quotation amount.");
      return;
    }

    if (quoteDescription.trim().length < 3) {
      showNotification("Please enter quotation details.");
      return;
    }

    setActionLoading(true);

    try {
      const response = await fetch(
        `${API_BASE_URL}/api/admin/bookings/${selectedBooking.id}/quote`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            amount,
            currency: "INR",
            description: quoteDescription.trim(),
            valid_until: quoteValidUntil || undefined,
          }),
        },
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to send quotation.");
      }

      showNotification("Quotation sent successfully to customer.");
      closeDetails();
      await fetchBookings(true);
    } catch (err) {
      showNotification(err.message || "Unable to send quotation.");
    } finally {
      setActionLoading(false);
    }
  };

  const getServiceDetails = (value) => {
    if (!value) return {};

    if (typeof value === "object") return value;

    try {
      return JSON.parse(value);
    } catch {
      return {};
    }
  };

  return (
    <div className="admin-dashboard">
      <aside className={`admin-sidebar ${mobileMenuOpen ? "open" : ""}`}>
        <div className="admin-sidebar-brand">
          <div className="admin-sidebar-logo">
            <Plane size={25} />
          </div>
          <div>
            <h2>GLOBAL WINGS</h2>
            <span>VACATIONS</span>
          </div>
        </div>

        <div className="admin-sidebar-section">MAIN MENU</div>
        <button
          className={`admin-sidebar-link ${activeSection === "bookings" ? "active" : ""}`}
          onClick={() => {
            setActiveSection("bookings");
            setMobileMenuOpen(false);
          }}
        >
          <LayoutDashboard size={19} />
          <span>Dashboard</span>
        </button>

        <button
          className={`admin-sidebar-link ${activeSection === "contacts" ? "active" : ""}`}
          onClick={() => {
            setActiveSection("contacts");
            setMobileMenuOpen(false);
          }}
        >
          <Mail size={19} />
          <span>Contact Enquiries</span>
        </button>

        <div className="admin-sidebar-bottom">
          <div className="admin-sidebar-user">
            <div className="admin-user-avatar">A</div>
            <div>
              <strong>Administrator</strong>
              <span>Super Admin</span>
            </div>
          </div>

          <button className="admin-logout-button" onClick={logout}>
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </aside>

      <main className="admin-main">
        <header className="admin-topbar">
          <button
            className="admin-mobile-menu"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <Menu size={22} />
          </button>

          <div>
            <span className="admin-topbar-label">ADMINISTRATION</span>
            <h1>Dashboard</h1>
          </div>

          <div className="admin-topbar-actions">
            <span className="admin-secure-label">
              <span className="admin-online-dot" />
              Secure Admin
            </span>

            <button
              className="admin-refresh-button"
              onClick={() => fetchBookings(true)}
              disabled={refreshing}
            >
              <RefreshCw
                size={17}
                className={refreshing ? "admin-spinning" : ""}
              />
              <span>Refresh</span>
            </button>
          </div>
        </header>

        <section className="admin-content">
          {activeSection === "bookings" && (
            <>
              <div className="admin-welcome">
                <div>
                  <h2>Welcome to your dashboard</h2>
                  <p>Manage customer bookings and travel enquiries.</p>
                </div>
                <div className="admin-welcome-icon">
                  <Plane size={30} />
                </div>
              </div>

              <div className="admin-stats-grid">
                <div className="admin-stat-card">
                  <div className="admin-stat-icon total">
                    <LayoutDashboard size={21} />
                  </div>
                  <span>Total Bookings</span>
                  <strong>{stats.total}</strong>
                </div>

                <div className="admin-stat-card">
                  <div className="admin-stat-icon pending">
                    <Clock3 size={21} />
                  </div>
                  <span>Pending</span>
                  <strong>{stats.pending}</strong>
                </div>

                <div className="admin-stat-card">
                  <div className="admin-stat-icon accepted">
                    <CheckCircle2 size={21} />
                  </div>
                  <span>Accepted</span>
                  <strong>{stats.accepted}</strong>
                </div>

                <div className="admin-stat-card">
                  <div className="admin-stat-icon quoted">
                    <FileText size={21} />
                  </div>
                  <span>Quoted</span>
                  <strong>{stats.quoted}</strong>
                </div>

                <div className="admin-stat-card">
                  <div className="admin-stat-icon rejected">
                    <XCircle size={21} />
                  </div>
                  <span>Rejected</span>
                  <strong>{stats.rejected}</strong>
                </div>
              </div>

              <section className="admin-bookings-panel">
                <div className="admin-panel-heading">
                  <div>
                    <h2>Customer Bookings</h2>
                    <p>View and manage all incoming booking requests.</p>
                  </div>
                  <span className="admin-booking-count">
                    {filteredBookings.length} Records
                  </span>
                </div>

                <div className="admin-booking-toolbar">
                  <div className="admin-search-box">
                    <Search size={18} />
                    <input
                      type="search"
                      placeholder="Search name, email or booking ID..."
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                    />
                  </div>

                  <div className="admin-filter-list">
                    {filters.map((filter) => (
                      <button
                        key={filter}
                        className={activeFilter === filter ? "active" : ""}
                        onClick={() => setActiveFilter(filter)}
                      >
                        {filter === "all"
                          ? "All"
                          : filter.charAt(0).toUpperCase() + filter.slice(1)}
                      </button>
                    ))}
                  </div>
                </div>

                {error && (
                  <div className="admin-error-box">
                    {error}
                    <button onClick={() => fetchBookings()}>Try Again</button>
                  </div>
                )}

                {loading ? (
                  <div className="admin-loading">
                    <RefreshCw size={25} className="admin-spinning" />
                    <p>Loading bookings...</p>
                  </div>
                ) : filteredBookings.length === 0 ? (
                  <div className="admin-empty-state">
                    <FileText size={38} />
                    <h3>No bookings found</h3>
                    <p>New customer booking requests will appear here.</p>
                  </div>
                ) : (
                  <div className="admin-table-wrapper">
                    <table className="admin-bookings-table">
                      <thead>
                        <tr>
                          <th>Booking Details</th>
                          <th>Customer</th>
                          <th>Service</th>
                          <th>Travel Date</th>
                          <th>Status</th>
                          <th>Action</th>
                        </tr>
                      </thead>

                      <tbody>
                        {filteredBookings.map((booking) => (
                          <tr key={booking.id}>
                            <td>
                              <strong className="admin-reference">
                                {booking.booking_reference}
                              </strong>
                              <span className="admin-date">
                                {formatDate(booking.created_at)}
                              </span>
                            </td>

                            <td>
                              <strong>{booking.customer_name}</strong>
                              <span className="admin-table-subtext">
                                {booking.customer_email}
                              </span>
                            </td>

                            <td>
                              <span className="admin-service-tag">
                                {formatService(booking.service_type)}
                              </span>
                              <span className="admin-table-subtext">
                                {booking.travel_to ||
                                  "Destination not specified"}
                              </span>
                            </td>

                            <td>{formatDate(booking.travel_date)}</td>

                            <td>
                              <span
                                className={`admin-status ${statusColors[booking.status] || "pending"}`}
                              >
                                {booking.status || "pending"}
                              </span>
                            </td>

                            <td>
                              <button
                                className="admin-view-button"
                                onClick={() => {
                                  setSelectedBooking(booking);
                                  setNotes(booking.admin_notes || "");
                                }}
                              >
                                View Details
                                <ChevronDown size={15} />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
            </>
          )}

          {activeSection === "contacts" && <AdminContactEnquiries />}
        </section>

        {activeSection === "contacts" && <AdminContactEnquiries />}
      </main>

      {notification && (
        <div className="admin-notification">
          <CheckCircle2 size={18} />
          {notification}
          <button
            onClick={() => setNotification("")}
            aria-label="Close notification"
          >
            <X size={17} />
          </button>
        </div>
      )}

      {selectedBooking && (
        <div className="admin-modal-overlay" onClick={closeDetails}>
          <div
            className="admin-details-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="admin-modal-header">
              <div>
                <span>BOOKING DETAILS</span>
                <h2>{selectedBooking.booking_reference}</h2>
              </div>
              <button onClick={closeDetails} aria-label="Close">
                <X size={21} />
              </button>
            </div>

            <div className="admin-modal-body">
              <div className="admin-modal-status">
                <span>Current Status</span>
                <span
                  className={`admin-status ${statusColors[selectedBooking.status] || "pending"}`}
                >
                  {selectedBooking.status}
                </span>
              </div>

              <h3>Customer Information</h3>

              <div className="admin-detail-grid">
                <div>
                  <Users size={17} />
                  <span>
                    <small>Customer Name</small>
                    <strong>{selectedBooking.customer_name}</strong>
                  </span>
                </div>

                <div>
                  <Mail size={17} />
                  <span>
                    <small>Email Address</small>
                    <strong>{selectedBooking.customer_email}</strong>
                  </span>
                </div>

                <div>
                  <Phone size={17} />
                  <span>
                    <small>Phone Number</small>
                    <strong>
                      {selectedBooking.customer_phone || "Not provided"}
                    </strong>
                  </span>
                </div>

                <div>
                  <Users size={17} />
                  <span>
                    <small>Passengers / Guests</small>
                    <strong>
                      {selectedBooking.passengers ?? "Not specified"}
                    </strong>
                  </span>
                </div>
              </div>

              <h3>Travel Information</h3>

              <div className="admin-detail-grid">
                <div>
                  <MapPin size={17} />
                  <span>
                    <small>From</small>
                    <strong>
                      {selectedBooking.travel_from || "Not specified"}
                    </strong>
                  </span>
                </div>

                <div>
                  <MapPin size={17} />
                  <span>
                    <small>Destination</small>
                    <strong>
                      {selectedBooking.travel_to || "Not specified"}
                    </strong>
                  </span>
                </div>

                <div>
                  <CalendarDays size={17} />
                  <span>
                    <small>Travel / Check-in Date</small>
                    <strong>{formatDate(selectedBooking.travel_date)}</strong>
                  </span>
                </div>

                <div>
                  <CalendarDays size={17} />
                  <span>
                    <small>Return / Check-out Date</small>
                    <strong>{formatDate(selectedBooking.return_date)}</strong>
                  </span>
                </div>
              </div>

              <h3>Additional Service Details</h3>

              <div className="admin-service-details">
                <strong>{formatService(selectedBooking.service_type)}</strong>
                {Object.entries(
                  getServiceDetails(selectedBooking.service_details),
                ).length > 0 ? (
                  Object.entries(
                    getServiceDetails(selectedBooking.service_details),
                  ).map(([key, value]) => (
                    <div key={key}>
                      <span>{formatService(key)}</span>
                      <strong>
                        {typeof value === "object"
                          ? JSON.stringify(value)
                          : String(value ?? "Not specified")}
                      </strong>
                    </div>
                  ))
                ) : (
                  <p>No additional details provided.</p>
                )}
              </div>

              <h3>Admin Notes</h3>

              <textarea
                className="admin-notes-input"
                placeholder="Add internal notes or message for the customer..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={3}
              />

              {selectedBooking.status !== "rejected" && (
                <>
                  <h3>Booking Actions</h3>

                  <div className="admin-modal-actions">
                    <button
                      className="admin-accept-button"
                      disabled={actionLoading}
                      onClick={() => updateStatus("accepted")}
                    >
                      <CheckCircle2 size={17} />
                      Accept
                    </button>

                    <button
                      className="admin-reject-button"
                      disabled={actionLoading}
                      onClick={() => updateStatus("rejected")}
                    >
                      <XCircle size={17} />
                      Reject
                    </button>

                    <button
                      className="admin-quote-toggle"
                      disabled={actionLoading}
                      onClick={() => setShowQuoteForm(!showQuoteForm)}
                    >
                      <FileText size={17} />
                      {showQuoteForm ? "Close Quote" : "Send Quote"}
                    </button>
                  </div>
                </>
              )}

              {showQuoteForm && selectedBooking.status !== "rejected" && (
                <form className="admin-quote-form" onSubmit={submitQuote}>
                  <h3>Send Customer Quotation</h3>

                  <label>Quotation Amount (INR)</label>
                  <input
                    type="number"
                    min="0.01"
                    step="0.01"
                    placeholder="Enter amount"
                    value={quoteAmount}
                    onChange={(e) => setQuoteAmount(e.target.value)}
                    required
                  />

                  <label>Quotation Description</label>
                  <textarea
                    rows={4}
                    placeholder="Enter package or service quotation details..."
                    value={quoteDescription}
                    onChange={(e) => setQuoteDescription(e.target.value)}
                    required
                    minLength={3}
                    maxLength={2000}
                  />

                  <label>Valid Until (Optional)</label>
                  <input
                    type="date"
                    min={new Date().toLocaleDateString("en-CA")}
                    value={quoteValidUntil}
                    onChange={(e) => setQuoteValidUntil(e.target.value)}
                  />

                  <button type="submit" disabled={actionLoading}>
                    <Send size={17} />
                    {actionLoading
                      ? "Sending..."
                      : "Send Quotation to Customer"}
                  </button>
                </form>
              )}

              {selectedBooking.admin_notes && (
                <p className="admin-existing-notes">
                  Previous notes: {selectedBooking.admin_notes}
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminDashboard;
