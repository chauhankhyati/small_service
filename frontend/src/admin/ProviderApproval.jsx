
import { useEffect, useState } from "react";
import { Check, X, BriefcaseBusiness } from "lucide-react";
import Sidebar from "../components/Sidebar";
import api from "../services/api";

function ProviderApproval() {
  const [providers, setProviders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadProviders = async () => {
    try {
      const response = await api.get("/providers");
      const data = response.data;
      const list = Array.isArray(data) ? data : data.providers || data.data || [];
      setProviders(list);
    } catch (err) {
      setError(err.response?.data?.message || "Providers load થઈ શક્યા નથી.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProviders();
  }, []);

  const updateStatus = async (id, status) => {
    if (!window.confirm(`શું provider ને ${status} કરવા માંગો છો?`)) return;
    try {
      await api.patch(`/admin/providers/${id}/status`, { status });
      await loadProviders();
    } catch (err) {
      alert(err.response?.data?.message || "Status update થઈ શક્યો નથી.");
    }
  };

  return (
    <div className="dashboard-layout">
      <Sidebar role="admin" />
      <main className="dashboard-main">
        <div className="page-header">
          <div>
            <h1>Provider Approval</h1>
            <p>Review and approve service provider accounts.</p>
          </div>
        </div>

        {loading ? <p>Loading providers...</p> : error ? <p>{error}</p> : (
          <div className="table-container">
            <table className="data-table">
              <thead>
                <tr><th>#</th><th>Provider</th><th>Email</th><th>Phone</th><th>Status</th><th>Actions</th></tr>
              </thead>
              <tbody>
                {providers.map((provider, index) => (
                  <tr key={provider._id}>
                    <td>{index + 1}</td>
                    <td>{provider.name || provider.user?.name || "—"}</td>
                    <td>{provider.email || provider.user?.email || "—"}</td>
                    <td>{provider.phone || "—"}</td>
                    <td><span className="status-badge">{provider.status || "pending"}</span></td>
                    <td>
                      <div className="table-actions">
                        <button className="action-btn edit-btn" onClick={() => updateStatus(provider._id, "approved")} title="Approve"><Check size={16} /></button>
                        <button className="action-btn delete-btn" onClick={() => updateStatus(provider._id, "rejected")} title="Reject"><X size={16} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
                {providers.length === 0 && <tr><td colSpan="6">No providers found.</td></tr>}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  );
}

export default ProviderApproval;
