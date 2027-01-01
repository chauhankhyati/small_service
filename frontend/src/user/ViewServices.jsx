import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import api from "../services/api";

function ViewServices() {
  const [services, setServices] = useState([]);

  useEffect(() => {
    api.get("/services")
      .then((res) => setServices(res.data.services || res.data || []))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="dashboard-layout">
      <Sidebar role="user" />
      <main className="dashboard-main">
        <div className="page-header">
          <h1>Available Services</h1>
          <p>Find the right service for your needs.</p>
        </div>

        <div className="service-grid">
          {services.map((service) => (
            <div className="service-card" key={service._id}>
              <h3>{service.name}</h3>
              <p>{service.description}</p>
              <h3>₹{service.price}</h3>
              <p>Provider: {service.provider?.name || "Service Provider"}</p>
              <Link to={`/user/book/${service._id}`} className="btn-primary">
                Book Now
              </Link>
            </div>
          ))}
        </div>

        {services.length === 0 && <p>No services available.</p>}
      </main>
    </div>
  );
}

export default ViewServices;