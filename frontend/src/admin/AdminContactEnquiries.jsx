
import { useCallback, useEffect, useState } from "react";
import {
  RefreshCw,
  Search,
  Mail,
  Phone,
  MessageSquare,
  CalendarDays,
  Eye,
  X,
  CheckCheck,
} from "lucide-react";

const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000";

function formatDate(value) {
  if (!value) return "Not specified";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "Not specified";

  return date.toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function AdminContactEnquiries() {
  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [updating, setUpdating] = useState(false);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [selectedEnquiry, setSelectedEnquiry] = useState(null);

  const fetchEnquiries = useCallback(async (refresh = false) => {
    const token = localStorage.getItem("gwv_admin_token");

    if (!token) {
      window.location.href = "/admin/login";
      return;
    }

    refresh ? setRefreshing(true) : setLoading(true);
    setError("");

    try {
      const response = await fetch(
        `${API_BASE_URL}/api/admin/contact-enquiries`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (response.status === 401 || response.status === 403) {
        localStorage.removeItem("gwv_admin_token");
        window.location.href = "/admin/login";
        return;
      }

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to load enquiries.");
      }

      setEnquiries(
        Array.isArray(data.enquiries) ? data.enquiries : []
      );
    } catch (err) {
      setError(err.message || "Unable to connect to server.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchEnquiries();
  }, [fetchEnquiries]);

  const updateStatus = async (enquiry, status) => {
    const token = localStorage.getItem("gwv_admin_token");

    if (!token) {
      window.location.href = "/admin/login";
      return;
    }

    setUpdating(true);
    setError("");

    try {
      const response = await fetch(
        `${API_BASE_URL}/api/admin/contact-enquiries/${enquiry.id}/status`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ status }),
        }
      );

      const data = await response.json();

      if (response.status === 401 || response.status === 403) {
        localStorage.removeItem("gwv_admin_token");
        window.location.href = "/admin/login";
        return;
      }

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to update status.");
      }

      setEnquiries((previous) =>
        previous.map((item) =>
          item.id === enquiry.id ? { ...item, status } : item
        )
      );

      setSelectedEnquiry((previous) =>
        previous && previous.id === enquiry.id
          ? { ...previous, status }
          : previous
      );
    } catch (err) {
      setError(err.message || "Unable to update enquiry status.");
    } finally {
      setUpdating(false);
    }
  };

  const filteredEnquiries = enquiries.filter((item) => {
    const query = search.trim().toLowerCase();

    if (!query) return true;

    return [
      item.customer_name,
      item.customer_email,
      item.customer_phone,
      item.subject,
      item.message,
    ].some((value) =>
      String(value || "").toLowerCase().includes(query)
    );
  });

  const getStatus = (status) => status || "new";

  return (
    <section className="admin-bookings-panel admin-contact-panel">
      <div className="admin-panel-heading">
        <div>
          <h2>Contact Enquiries</h2>
          <p>View and manage messages received from website visitors.</p>
        </div>

        <span className="admin-booking-count">
          {filteredEnquiries.length} Records
        </span>
      </div>

      <div className="admin-booking-toolbar">
        <div className="admin-search-box">
          <Search size={18} />
          <input
            type="search"
            placeholder="Search name, email or subject..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <button
          className="admin-refresh-button"
          onClick={() => fetchEnquiries(true)}
          disabled={refreshing}
        >
          <RefreshCw
            size={17}
            className={refreshing ? "admin-spinning" : ""}
          />
          Refresh
        </button>
      </div>

      {error && (
        <div className="admin-error-box">
          {error}
          <button onClick={() => setError("")}>Close</button>
        </div>
      )}

      {loading ? (
        <div className="admin-loading">
          <RefreshCw size={25} className="admin-spinning" />
          <p>Loading contact enquiries...</p>
        </div>
      ) : filteredEnquiries.length === 0 ? (
        <div className="admin-empty-state">
          <MessageSquare size={38} />
          <h3>No enquiries found</h3>
          <p>New contact messages will appear here.</p>
        </div>
      ) : (
        <div className="admin-table-wrapper">
          <table className="admin-bookings-table">
            <thead>
              <tr>
                <th>Customer</th>
                <th>Contact</th>
                <th>Subject</th>
                <th>Date</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredEnquiries.map((item) => (
                <tr key={item.id}>
                  <td>
                    <strong>{item.customer_name}</strong>
                  </td>

                  <td>
                    <strong>{item.customer_email}</strong>
                    <span className="admin-table-subtext">
                      {item.customer_phone || "No phone provided"}
                    </span>
                  </td>

                  <td>{item.subject}</td>
                  <td>{formatDate(item.created_at)}</td>

                  <td>
                    <span className={`admin-status ${getStatus(item.status)}`}>
                      {getStatus(item.status)}
                    </span>
                  </td>

                  <td>
                    <button
                      className="admin-view-button"
                      onClick={() => setSelectedEnquiry(item)}
                    >
                      View Message
                      <Eye size={15} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {selectedEnquiry && (
        <div
          className="admin-modal-overlay"
          onClick={() => !updating && setSelectedEnquiry(null)}
        >
          <div
            className="admin-details-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="admin-modal-header">
              <div>
                <span>CONTACT ENQUIRY</span>
                <h2>{selectedEnquiry.subject}</h2>
              </div>

              <button
                onClick={() => setSelectedEnquiry(null)}
                disabled={updating}
                aria-label="Close"
              >
                <X size={21} />
              </button>
            </div>

            <div className="admin-modal-body">
              <div className="admin-modal-status">
                <span>Current Status</span>
                <span className={`admin-status ${getStatus(selectedEnquiry.status)}`}>
                  {getStatus(selectedEnquiry.status)}
                </span>
              </div>

              <h3>Customer Information</h3>

              <div className="admin-detail-grid">
                <div>
                  <MessageSquare size={17} />
                  <span>
                    <small>Customer Name</small>
                    <strong>{selectedEnquiry.customer_name}</strong>
                  </span>
                </div>

                <div>
                  <Mail size={17} />
                  <span>
                    <small>Email Address</small>
                    <strong>{selectedEnquiry.customer_email}</strong>
                  </span>
                </div>

                <div>
                  <Phone size={17} />
                  <span>
                    <small>Phone Number</small>
                    <strong>{selectedEnquiry.customer_phone || "Not provided"}</strong>
                  </span>
                </div>

                <div>
                  <CalendarDays size={17} />
                  <span>
                    <small>Received On</small>
                    <strong>{formatDate(selectedEnquiry.created_at)}</strong>
                  </span>
                </div>
              </div>

              <h3>Customer Message</h3>

              <div className="admin-service-details">
                <p style={{ whiteSpace: "pre-wrap", lineHeight: 1.8 }}>
                  {selectedEnquiry.message}
                </p>
              </div>

              <div className="admin-contact-actions">
                <button
                  className="admin-refresh-button"
                  disabled={updating || selectedEnquiry.status === "read"}
                  onClick={() => updateStatus(selectedEnquiry, "read")}
                >
                  <Eye size={16} />
                  {updating ? "Updating..." : "Mark as Read"}
                </button>

                <button
                  className="admin-primary-button"
                  disabled={updating || selectedEnquiry.status === "replied"}
                  onClick={() => updateStatus(selectedEnquiry, "replied")}
                >
                  <CheckCheck size={16} />
                  {updating ? "Updating..." : "Mark as Replied"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default AdminContactEnquiries;
