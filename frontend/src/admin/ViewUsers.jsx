
import { useEffect, useState } from "react";
import { Search } from "lucide-react";
import Sidebar from "../components/Sidebar";
import api from "../services/api";

function ViewUsers() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadUsers = async () => {
      try {
        const response = await api.get("/users");
        const data = response.data;
        setUsers(Array.isArray(data) ? data : data.users || data.data || []);
      } catch (err) {
        setError(err.response?.data?.message || "Users load થઈ શક્યા નથી.");
      } finally {
        setLoading(false);
      }
    };
    loadUsers();
  }, []);

  const filtered = users.filter((user) =>
    `${user.name || ""} ${user.email || ""} ${user.phone || ""}`
      .toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="dashboard-layout">
      <Sidebar role="admin" />
      <main className="dashboard-main">
        <div className="page-header">
          <div><h1>View Users</h1><p>View all registered customers.</p></div>
          <span className="status-badge">Total Users: {users.length}</span>
        </div>
        <div className="search-box">
          <Search size={18} />
          <input placeholder="Search by name, email or phone..."
            value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        {loading ? <p>Loading users...</p> : error ? <p>{error}</p> : (
          <div className="table-container">
            <table className="data-table">
              <thead><tr><th>#</th><th>Name</th><th>Email</th><th>Phone</th><th>Role</th></tr></thead>
              <tbody>
                {filtered.map((user, index) => (
                  <tr key={user._id || index}>
                    <td>{index + 1}</td><td>{user.name || "—"}</td>
                    <td>{user.email || "—"}</td><td>{user.phone || "—"}</td>
                    <td>{user.role || "user"}</td>
                  </tr>
                ))}
                {filtered.length === 0 && <tr><td colSpan="5">No users found.</td></tr>}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  );
}

export default ViewUsers;
