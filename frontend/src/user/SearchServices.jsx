import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Search } from "lucide-react";
import Sidebar from "../components/Sidebar";
import api from "../services/api";

function SearchServices() {
  const [services, setServices] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    api.get("/services")
      .then((res) => setServices(res.data.services || res.data || []))
      .catch((err) => console.error(err));
  }, []);

  const filteredServices = services.filter((service) =>
    `${service.name} ${service.description}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="dashboard-layout">
      <Sidebar role="user" />
      <main className="dashboard-main">
        <div className="page-header">
          <h1>Search Services</h1>
          <p>Search services by name or description.</p>
        </div>

        <div className="search-box">
          <Search />
          <input
            type="text"
            placeholder="Search services..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="service-grid">
          {filteredServices.map((service) => (
            <div className="service-card" key={service._id}>
              <h3>{service.name}</h3>
              <p>{service.description}</p>
              <h3>₹{service.price}</h3>
              <Link to={`/user/book/${service._id}`} className="btn-primary">
                Book Now
              </Link>
            </div>
          ))}
        </div>

        {filteredServices.length === 0 && <p>No matching services found.</p>}
      </main>
    </div>
  );
}

export default SearchServices;