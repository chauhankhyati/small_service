import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { UserRound } from "lucide-react";
import Sidebar from "../components/Sidebar";
import api from "../services/api";

function ViewProviders() {
  const [providers, setProviders] = useState([]);

  useEffect(() => {
    api.get("/providers")
      .then((res) => setProviders(res.data.providers || res.data || []))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="dashboard-layout">
      <Sidebar role="user" />
      <main className="dashboard-main">
        <div className="page-header">
          <h1>Our Service Providers</h1>
          <p>Explore trusted service providers.</p>
        </div>

        <div className="service-grid">
          {providers.map((provider) => (
            <div className="service-card" key={provider._id}>
              <UserRound size={35} />
              <h3>{provider.name || provider.user?.name}</h3>
              <p>{provider.description || "Professional Service Provider"}</p>
              <Link to={`/user/provider/${provider._id}`} className="btn-primary">
                View Details
              </Link>
            </div>
          ))}
        </div>

        {providers.length === 0 && <p>No providers available.</p>}
      </main>
    </div>
  );
}

export default ViewProviders;