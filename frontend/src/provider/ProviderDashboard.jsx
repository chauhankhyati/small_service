import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { BriefcaseBusiness, CalendarDays, Star, Clock } from "lucide-react";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";

function ProviderDashboard() {
  const { user } = useAuth();
  const [services, setServices] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  const id = user?._id || user?.id;

  useEffect(() => {
    if (!id) return;

    Promise.all([
      api.get(`/services/provider/${id}`),
      api.get(`/bookings/provider/${id}`),
      api.get(`/reviews/provider/${id}`),
    ])
      .then(([s, b, r]) => {
        setServices(s.data.services || s.data || []);
        setBookings(b.data.bookings || b.data || []);
        setReviews(r.data.reviews || r.data || []);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [id]);

  const pending = bookings.filter((b) => b.status === "pending").length;

  const stats = [
    { title: "My Services", value: services.length, icon: BriefcaseBusiness },
    { title: "Total Bookings", value: bookings.length, icon: CalendarDays },
    { title: "Pending Bookings", value: pending, icon: Clock },
    { title: "Total Reviews", value: reviews.length, icon: Star },
  ];

  return (
    <div className="page-container">
      <h1>Provider Dashboard</h1>
      <p>Welcome back, {user?.name || "Provider"}!</p>

      <div className="dashboard-stats">
        {stats.map((item) => (
          <div className="stat-card" key={item.title}>
            <item.icon size={28} />
            <h2>{loading ? "..." : item.value}</h2>
            <p>{item.title}</p>
          </div>
        ))}
      </div>

      <div className="dashboard-grid">
        <Link to="/provider/profile" className="dashboard-card">My Profile →</Link>
        <Link to="/provider/services/add" className="dashboard-card">Add New Service →</Link>
        <Link to="/provider/bookings" className="dashboard-card">Manage Bookings →</Link>
        <Link to="/provider/reviews" className="dashboard-card">View Reviews →</Link>
      </div>

      <h2>Recent Bookings</h2>
      {bookings.slice(0, 5).map((b) => (
        <div className="dashboard-card" key={b._id}>
          <strong>{b.service?.name || b.serviceName || "Service Booking"}</strong>
          <span> — {b.status}</span>
        </div>
      ))}
      {!loading && bookings.length === 0 && <p>No bookings available.</p>}
    </div>
  );
}

export default ProviderDashboard;