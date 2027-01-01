import { useEffect, useState } from "react";
import api from "../services/api";

function ViewCategories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("/categories")
      .then((res) => setCategories(res.data.categories || res.data || []))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="page-container">
      <h1>Available Service Categories</h1>
      {loading ? <p>Loading categories...</p> : (
        <div className="service-grid">
          {categories.map((c) => (
            <div className="dashboard-card" key={c._id}>
              <h3>{c.name}</h3>
              <p>{c.description}</p>
            </div>
          ))}
        </div>
      )}
      {!loading && categories.length === 0 && <p>No categories found.</p>}
    </div>
  );
}

export default ViewCategories;