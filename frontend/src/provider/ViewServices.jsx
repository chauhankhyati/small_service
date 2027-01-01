import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";

function ViewServices() {
  const { user } = useAuth();
  const id = user?._id || user?.id;
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    api.get(`/services/provider/${id}`)
      .then((res) => setServices(res.data.services || res.data || []))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [id]);

  return (
    <div className="page-container">
      <div className="page-heading">
        <h1>My Services</h1>
        <Link className="primary-btn" to="/provider/services/add">+ Add Service</Link>
      </div>

      {loading ? <p>Loading services...</p> : (
        <div className="service-grid">
          {services.map((s) => (
            <div className="dashboard-card" key={s._id}>
              <h3>{s.name}</h3>
              <p>{s.description}</p>
              <h3>₹{s.price}</h3>
              <p>{s.category?.name || "Service Category"}</p>
              <div className="action-row">
                <Link to={`/provider/services/update/${s._id}`}>Edit</Link>
                <Link to={`/provider/services/delete/${s._id}`}>Delete</Link>
              </div>
            </div>
          ))}
        </div>
      )}
      {!loading && services.length === 0 && <p>You have not added any services yet.</p>}
    </div>
  );
}

export default ViewServices;