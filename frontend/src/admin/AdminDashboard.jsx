
import { useEffect, useState } from "react";
import { Users, BriefcaseBusiness, CalendarCheck, Layers, Star } from "lucide-react";
import { Link } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import api from "../services/api";

function AdminDashboard() {
  const [stats, setStats] = useState({
    users: 0,
    providers: 0,
    bookings: 0,
    categories: 0,
    reviews: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        const response = await api.get("/admin/dashboard");
        const data = response.data.dashboard || response.data.data || response.data;
        setStats({
          users: data.totalUsers ?? data.users ?? 0,
          providers: data.totalProviders ?? data.providers ?? 0,
          bookings: data.totalBookings ?? data.bookings ?? 0,
          categories: data.totalCategories ?? data.categories ?? 0,
          reviews: data.totalReviews ?? data.reviews ?? 0
        });
      } catch (error) {
        console.error("Dashboard error:", error);
      } finally {
        setLoading(false);
      }
    };
    loadDashboard();
  }, []);

  const cards = [
    { title: "Total Users", value: stats.users, icon: Users, link: "/admin/users" },
    { title: "Total Providers", value: stats.providers, icon: BriefcaseBusiness, link: "/admin/providers" },
    { title: "Total Bookings", value: stats.bookings, icon: CalendarCheck, link: "/admin/bookings" },
    { title: "Categories", value: stats.categories, icon: Layers, link: "/admin/categories" },
    { title: "Reviews", value: stats.reviews, icon: Star, link: "/admin/reviews" }
  ];

  return (
    <div className="dashboard-layout">
      <Sidebar role="admin" />
      <main className="dashboard-main">
        <div className="page-header">
          <div>
            <h1>Admin Dashboard</h1>
            <p>Welcome to your Small Service Booking administration panel.</p>
          </div>
        </div>

        {loading ? <p>Loading dashboard...</p> : (
          <div className="stats-grid">
            {cards.map((card) => {
              const Icon = card.icon;
              return (
                <Link to={card.link} className="stat-card" key={card.title}>
                  <div className="stat-icon"><Icon size={24} /></div>
                  <div>
                    <p>{card.title}</p>
                    <h2>{card.value}</h2>
                  </div>
                </Link>
              );
            })}
          </div>
        )}

        <section className="content-card">
          <h2>Quick Actions</h2>
          <div className="quick-actions">
            <Link className="btn btn-primary" to="/admin/add-category">Add Category</Link>
            <Link className="btn btn-secondary" to="/admin/provider-approval">Provider Approval</Link>
            <Link className="btn btn-secondary" to="/admin/users">View Users</Link>
          </div>
        </section>
      </main>
    </div>
  );
}

export default AdminDashboard;
