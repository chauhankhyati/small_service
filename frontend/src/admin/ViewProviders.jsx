import { useEffect, useState } from "react";
import api from "../services/api";
import { Link } from "react-router-dom";

function ViewProviders() {
  const [providers, setProviders] = useState([]);

  useEffect(() => {
    fetchProviders();
  }, []);

  const fetchProviders = async () => {
    try {
      const res = await api.get("/providers");
      setProviders(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
      <h2>All Providers</h2>

      {providers.map((provider) => (
        <div key={provider._id}>
          <h3>{provider.name}</h3>
          <p>{provider.email}</p>
          <Link to={`/user/providers/${provider._id}`}>View Details</Link>
        </div>
      ))}
    </div>
  );
}

export default ViewProviders;