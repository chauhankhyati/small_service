
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import api from "../services/api";

function AddCategory() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", description: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await api.post("/categories", form);
      alert("Category successfully added.");
      navigate("/admin/categories");
    } catch (err) {
      setError(err.response?.data?.message || "Category add થઈ શકી નથી.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="dashboard-layout">
      <Sidebar role="admin" />
      <main className="dashboard-main">
        <div className="page-header">
          <div><h1>Add Category</h1><p>Create a new service category.</p></div>
        </div>

        <form className="content-card form-card" onSubmit={handleSubmit}>
          {error && <p className="form-error">{error}</p>}
          <div className="form-group">
            <label>Category Name</label>
            <input className="form-control" required value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="e.g. Home Cleaning" />
          </div>
          <div className="form-group">
            <label>Description</label>
            <textarea className="form-control" rows="5" value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="Enter category description" />
          </div>
          <button className="btn btn-primary" type="submit" disabled={loading}>
            {loading ? "Saving..." : "Add Category"}
          </button>
        </form>
      </main>
    </div>
  );
}

export default AddCategory;
