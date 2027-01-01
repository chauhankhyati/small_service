import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { CalendarDays, Search, Star, User } from "lucide-react";
import Sidebar from "../components/Sidebar";
import api from "../services/api";

function UserDashboard() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const res = await api.get("/bookings/user");
        setBookings(res.data.bookings || res.data || []);
      } catch (error) {
        console.error(error);
      }
    };
    fetchBookings();
  }, []);

  return (
    <div className="dashboard-layout">
      <Sidebar role="user" />
      <main className="dashboard-main">
        <div className="page-header">
          <div>
            <h1>User Dashboard</h1>
            <p>Welcome back! Manage your service bookings.</p>
          </div>
        </div>

        <div className="stats-grid">
          <div className="stat-card">
            <CalendarDays />
            <h3>{bookings.length}</h3>
            <p>Total Bookings</p>
          </div>
          <div className="stat-card">
            <Search />
            <h3>Explore</h3>
            <p>Find Services</p>
          </div>
          <div className="stat-card">
            <Star />
            <h3>Reviews</h3>
            <p>Share Experience</p>
          </div>
        </div>

        <div className="dashboard-card">
          <h2>Quick Actions</h2>
          <div className="quick-actions">
            <Link to="/user/categories" className="action-card">
              <Search />
              <span>Browse Categories</span>
            </Link>
            <Link to="/user/services" className="action-card">
              <CalendarDays />
              <span>View Services</span>
            </Link>
            <Link to="/user/profile" className="action-card">
              <User />
              <span>My Profile</span>
            </Link>
          </div>
        </div>

        <div className="dashboard-card">
          <h2>Recent Bookings</h2>
          {bookings.length === 0 ? (
            <p>No bookings found.</p>
          ) : (
            bookings.slice(0, 5).map((booking) => (
              <div className="booking-row" key={booking._id}>
                <span>{booking.service?.name || "Service Booking"}</span>
                <span className="status-badge">{booking.status}</span>
              </div>
            ))
          )}
        </div>
      </main>
    </div>
  );
}

export default UserDashboard;