
import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard, UserRound, Users, BriefcaseBusiness,
  Layers, CalendarCheck, Star, PlusCircle, CheckCircle,
  LockKeyhole, LogOut, Menu, X
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

const menus = {
  admin: [
    { title: "Dashboard", path: "/admin/dashboard", icon: LayoutDashboard },
    { title: "Provider Approval", path: "/admin/provider-approval", icon: CheckCircle },
    { title: "Add Category", path: "/admin/add-category", icon: PlusCircle },
    { title: "View Categories", path: "/admin/categories", icon: Layers },
    { title: "View Users", path: "/admin/users", icon: Users },
    { title: "View Providers", path: "/admin/providers", icon: BriefcaseBusiness },
    { title: "View Bookings", path: "/admin/bookings", icon: CalendarCheck },
    { title: "View Reviews", path: "/admin/reviews", icon: Star },
    { title: "Change Password", path: "/admin/change-password", icon: LockKeyhole }
  ],
  user: [
    { title: "Dashboard", path: "/user/dashboard", icon: LayoutDashboard },
    { title: "My Profile", path: "/user/profile", icon: UserRound },
    { title: "Categories", path: "/user/categories", icon: Layers },
    { title: "Services", path: "/user/services", icon: BriefcaseBusiness },
    { title: "Search Services", path: "/user/search", icon: Users },
    { title: "Providers", path: "/user/providers", icon: Users },
    { title: "My Bookings", path: "/user/bookings", icon: CalendarCheck },
    { title: "My Reviews", path: "/user/reviews", icon: Star },
    { title: "Change Password", path: "/user/change-password", icon: LockKeyhole }
  ],
  provider: [
    { title: "Dashboard", path: "/provider/dashboard", icon: LayoutDashboard },
    { title: "My Profile", path: "/provider/profile", icon: UserRound },
    { title: "Add Service", path: "/provider/add-service", icon: PlusCircle },
    { title: "View Services", path: "/provider/services", icon: BriefcaseBusiness },
    { title: "Categories", path: "/provider/categories", icon: Layers },
    { title: "View Bookings", path: "/provider/bookings", icon: CalendarCheck },
    { title: "View Reviews", path: "/provider/reviews", icon: Star },
    { title: "Change Password", path: "/provider/change-password", icon: LockKeyhole }
  ]
};

function Sidebar({ role = "user" }) {
  const [open, setOpen] = useState(false);
  const { logout, user } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const items = menus[role] || menus.user;

  return (
    <>
      <button className="sidebar-mobile-toggle" onClick={() => setOpen(!open)}>
        {open ? <X /> : <Menu />} Menu
      </button>

      {open && <div className="sidebar-overlay" onClick={() => setOpen(false)} />}

      <aside className={`sidebar ${open ? "sidebar-open" : ""}`}>
        <div className="sidebar-brand">
          <span className="brand-icon">S</span>
          <span>Service<span className="brand-highlight">Book</span></span>
        </div>

        <div className="sidebar-user">
          <div className="sidebar-avatar">{user?.name?.charAt(0)?.toUpperCase() || "A"}</div>
          <div>
            <strong>{user?.name || "Account"}</strong>
            <small>{role} account</small>
          </div>
        </div>

        <nav className="sidebar-nav">
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setOpen(false)}
                className={({ isActive }) => isActive ? "sidebar-link active" : "sidebar-link"}
              >
                <Icon size={19} />
                <span>{item.title}</span>
              </NavLink>
            );
          })}
        </nav>

        <button className="sidebar-logout" onClick={handleLogout}>
          <LogOut size={19} /> Logout
        </button>
      </aside>
    </>
  );
}

export default Sidebar;
