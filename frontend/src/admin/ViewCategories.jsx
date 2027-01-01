
import { useEffect, useState } from "react";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import api from "../services/api";

function ViewCategories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadCategories = async () => {
    try {
      const response = await api.get("/categories");
      const data = response.data;
      setCategories(Array.isArray(data) ? data : data.categories || data.data || []);
    } catch (err) {
      setError(err.response?.data?.message || "Categories load થઈ શકી નથી.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadCategories(); }, []);

  const removeCategory = async (id) => {
    if (!window.confirm("આ category delete કરવી છે?")) return;
    try {
      await api.delete(`/categories/${id}`);
      setCategories((old) => old.filter((item) => item._id !== id));
    } catch (err) {
      alert(err.response?.data?.message || "Category delete થઈ શકી નથી.");
    }
  };

  return (
    <div className="dashboard-layout">
      <Sidebar role="admin" />
      <main className="dashboard-main">
        <div className="page-header">
          <div><h1>View Categories</h1><p>Manage all service categories.</p></div>
          <Link to="/admin/add-category" className="btn btn-primary"><Plus size={17} /> Add Category</Link>
        </div>

        {loading ? <p>Loading categories...</p> : error ? <p>{error}</p> : (
          <div className="table-container">
            <table className="data-table">
              <thead><tr><th>#</th><th>Category Name</th><th>Description</th><th>Actions</th></tr></thead>
              <tbody>
                {categories.map((item, index) => (
                  <tr key={item._id}>
                    <td>{index + 1}</td>
                    <td>{item.name || item.categoryName || "—"}</td>
                    <td>{item.description || "—"}</td>
                    <td>
                      <div className="table-actions">
                        <Link className="action-btn edit-btn" to={`/admin/update-category/${item._id}`}><Pencil size={16} /></Link>
                        <Link className="action-btn delete-btn" to={`/admin/delete-category/${item._id}`}><Trash2 size={16} /></Link>
                      </div>
                    </td>
                  </tr>
                ))}
                {categories.length === 0 && <tr><td colSpan="4">No categories found.</td></tr>}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  );
}

export default ViewCategories;
