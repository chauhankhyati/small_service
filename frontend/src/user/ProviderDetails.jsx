import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { UserRound } from "lucide-react";
import Sidebar from "../components/Sidebar";
import api from "../services/api";

function ProviderDetails() {
  const { id } = useParams();
  const [provider, setProvider] = useState(null);
  const [services, setServices] = useState([]);

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        const [providerRes, serviceRes] = await Promise.all([
          api.get(`/providers/${id}`),
          api.get(`/services/provider/${id}`),
        ]);
        setProvider(providerRes.data.provider || providerRes.data);
        setServices(serviceRes.data.services || serviceRes.data || []);
      } catch (error) {
        console.error(error);
      }
    };
    fetchDetails();
  }, [id]);

  return (
    <div className="dashboard-layout">
      <Sidebar role="user" />
      <main className="dashboard-main">
        {provider ? (
          <>
            <div className="page-header">
              <UserRound size={40} />
              <div>
                <h1>{provider.name || provider.user?.name}</h1>
                <p>{provider.description || "Service Provider Details"}</p>
              </div>
            </div>

            <h2>Provider Services</h2>
            <div className="service-grid">
              {services.map((service) => (
                <div className="service-card" key={service._id}>
                  <h3>{service.name}</h3>
                  <p>{service.description}</p>
                  <h3>₹{service.price}</h3>
                  <Link to={`/user/book/${service._id}`} className="btn-primary">
                    Book This Service
                  </Link>
                </div>
              ))}
            </div>
            {services.length === 0 && <p>No services found for this provider.</p>}
          </>
        ) : (
          <p>Loading provider details...</p>
        )}
      </main>
    </div>
  );
}

export default ProviderDetails;