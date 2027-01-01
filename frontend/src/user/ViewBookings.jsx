import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { CalendarDays } from "lucide-react";
import Sidebar from "../components/Sidebar";
import api from "../services/api";

function ViewBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const res = await api.get("/bookings/user");
        setBookings(res.data.bookings || res.data || []);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, []);

  return (
    <div className="dashboard-layout">
      <Sidebar role="user" />
      <main className="dashboard-main">
        <div className="page-header">
          <h1>My Bookings</h1>
          <p>View and manage all your service bookings.</p>
        </div>

        {loading ? (
          <p>Loading bookings...</p>
        ) : bookings.length === 0 ? (
          <div className="dashboard-card">
            <CalendarDays size={40} />
            <h3>No Bookings Found</h3>
            <p>You have not booked any services yet.</p>
            <Link to="/user/services" className="btn-primary">
              Explore Services
            </Link>
          </div>
        ) : (
          <div className="table-wrapper">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Service</th>
                  <th>Date</th>
                  <th>Amount</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {bookings.map((booking) => (
                  <tr key={booking._id}>
                    <td>{booking.service?.name || "Service"}</td>
                    <td>
                      {booking.bookingDate
                        ? new Date(booking.bookingDate).toLocaleDateString()
                        : "N/A"}
                    </td>
                    <td>₹{booking.service?.price || booking.amount || 0}</td>
                    <td>
                      <span className="status-badge">{booking.status}</span>
                    </td>
                    <td>
                      {booking.status === "pending" && (
                        <Link
                          to={`/user/cancel-booking/${booking._id}`}
                          className="btn-danger"
                        >
                          Cancel
                        </Link>
                      )}

                      {booking.status === "completed" && (
                        <Link
                          to={`/user/add-review/${booking._id}`}
                          className="btn-primary"
                        >
                          Add Review
                        </Link>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  );
}

export default ViewBookings;