import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import api from "../services/api";

function ViewCategories() {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    api.get("/categories")
      .then((res) => setCategories(res.data.categories || res.data || []))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="dashboard-layout">
      <Sidebar role="user" />
      <main className="dashboard-main">
        <div className="page-header">
          <h1>Service Categories</h1>
          <p>Choose a category to explore available services.</p>
        </div>

        <div className="service-grid">
          {categories.map((category) => (
            <div className="service-card" key={category._id}>
              <h3>{category.name}</h3>
              <p>{category.description || "Explore services in this category."}</p>
              <Link to={`/user/services?category=${category._id}`} className="btn-primary">
                Explore Services
              </Link>
            </div>
          ))}
        </div>

        {categories.length === 0 && <p>No categories available.</p>}
      </main>
    </div>
  );
}

export default ViewCategories;