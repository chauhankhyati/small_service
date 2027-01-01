
import { useEffect, useState } from "react";
import { Search } from "lucide-react";
import Sidebar from "../components/Sidebar";
import api from "../services/api";

function ViewBookings() {
  const [bookings, setBookings] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadBookings = async () => {
      try {
        const response = await api.get("/admin/bookings");
        const data = response.data;
        setBookings(Array.isArray(data) ? data : data.bookings || data.data || []);
      } catch (err) {
        setError(err.response?.data?.message || "Bookings load થઈ શક્યા નથી.");
      } finally {
        setLoading(false);
      }
    };
    loadBookings();
  }, []);

  const filtered = bookings.filter((booking) =>
    `${booking._id || ""} ${booking.status || ""} ${booking.service?.name || booking.serviceName || ""}`
      .toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="dashboard-layout">
      <Sidebar role="admin" />
      <main className="dashboard-main">
        <div className="page-header">
          <div><h1>View Bookings</h1><p>Monitor all customer service bookings.</p></div>
          <span className="status-badge">Total: {bookings.length}</span>
        </div>
        <div className="search-box">
          <Search size={18} />
          <input placeholder="Search booking ID, service or status..."
            value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        {loading ? <p>Loading bookings...</p> : error ? <p>{error}</p> : (
          <div className="table-container">
            <table className="data-table">
              <thead><tr><th>#</th><th>Booking ID</th><th>Service</th><th>Customer</th><th>Provider</th><th>Date</th><th>Status</th></tr></thead>
              <tbody>
                {filtered.map((booking, index) => (
                  <tr key={booking._id || index}>
                    <td>{index + 1}</td>
                    <td>{booking._id?.slice(-7) || "—"}</td>
                    <td>{booking.service?.name || booking.serviceName || "—"}</td>
                    <td>{booking.user?.name || booking.customer?.name || "—"}</td>
                    <td>{booking.provider?.name || "—"}</td>
                    <td>{booking.bookingDate ? new Date(booking.bookingDate).toLocaleDateString() : "—"}</td>
                    <td><span className="status-badge">{booking.status || "pending"}</span></td>
                  </tr>
                ))}
                {filtered.length === 0 && <tr><td colSpan="7">No bookings found.</td></tr>}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  );
}

export default ViewBookings;
