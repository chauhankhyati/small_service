import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";

function ViewBookings() {
  const { user } = useAuth();
  const id = user?._id || user?.id;
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    api.get(`/bookings/provider/${id}`)
      .then((res) => setBookings(res.data.bookings || res.data || []))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [id]);

  return (
    <div className="page-container">
      <h1>Customer Bookings</h1>
      {loading ? <p>Loading bookings...</p> : (
        <div className="table-wrapper">
          <table>
            <thead>
              <tr><th>Service</th><th>Customer</th><th>Date</th><th>Status</th><th>Action</th></tr>
            </thead>
            <tbody>
              {bookings.map((b) => (
                <tr key={b._id}>
                  <td>{b.service?.name || b.serviceName || "Service"}</td>
                  <td>{b.user?.name || b.customer?.name || "Customer"}</td>
                  <td>{b.bookingDate ? new Date(b.bookingDate).toLocaleDateString() : "—"}</td>
                  <td>{b.status}</td>
                  <td><Link to={`/provider/bookings/${b._id}`}>Details</Link></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {!loading && bookings.length === 0 && <p>No bookings found.</p>}
    </div>
  );
}

export default ViewBookings;