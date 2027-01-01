
import { useEffect, useState } from "react";
import { Search } from "lucide-react";
import Sidebar from "../components/Sidebar";
import api from "../services/api";

function ViewProviders() {
  const [providers, setProviders] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadProviders = async () => {
      try {
        const response = await api.get("/providers");
        const data = response.data;
        setProviders(Array.isArray(data) ? data : data.providers || data.data || []);
      } catch (err) {
        setError(err.response?.data?.message || "Providers load થઈ શક્યા નથી.");
      } finally {
        setLoading(false);
      }
    };
    loadProviders();
  }, []);

  const filtered = providers.filter((provider) =>
    `${provider.name || provider.user?.name || ""} ${provider.email || provider.user?.email || ""}`
      .toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="dashboard-layout">
      <Sidebar role="admin" />
      <main className="dashboard-main">
        <div className="page-header">
          <div><h1>View Providers</h1><p>View all service providers.</p></div>
          <span className="status-badge">Total Providers: {providers.length}</span>
        </div>
        <div className="search-box">
          <Search size={18} />
          <input placeholder="Search providers..."
            value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        {loading ? <p>Loading providers...</p> : error ? <p>{error}</p> : (
          <div className="table-container">
            <table className="data-table">
              <thead><tr><th>#</th><th>Name</th><th>Email</th><th>Phone</th><th>Status</th></tr></thead>
              <tbody>
                {filtered.map((provider, index) => (
                  <tr key={provider._id || index}>
                    <td>{index + 1}</td>
                    <td>{provider.name || provider.user?.name || "—"}</td>
                    <td>{provider.email || provider.user?.email || "—"}</td>
                    <td>{provider.phone || "—"}</td>
                    <td><span className="status-badge">{provider.status || "—"}</span></td>
                  </tr>
                ))}
                {filtered.length === 0 && <tr><td colSpan="5">No providers found.</td></tr>}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  );
}

export default ViewProviders;
