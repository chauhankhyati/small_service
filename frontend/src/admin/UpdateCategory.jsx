
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import api from "../services/api";

function UpdateCategory() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", description: "" });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadCategory = async () => {
      try {
        const response = await api.get(`/categories/${id}`);
        const item = response.data.category || response.data.data || response.data;
        setForm({
          name: item.name || item.categoryName || "",
          description: item.description || ""
        });
      } catch (err) {
        setError(err.response?.data?.message || "Category મળી નથી.");
      } finally {
        setLoading(false);
      }
    };
    loadCategory();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    try {
      await api.put(`/categories/${id}`, form);
      alert("Category updated successfully.");
      navigate("/admin/categories");
    } catch (err) {
      setError(err.response?.data?.message || "Category update થઈ શકી નથી.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="dashboard-layout">
      <Sidebar role="admin" />
      <main className="dashboard-main">
        <div className="page-header">
          <div><h1>Update Category</h1><p>Edit category information.</p></div>
        </div>
        {loading ? <p>Loading category...</p> : (
          <form className="content-card form-card" onSubmit={handleSubmit}>
            {error && <p className="form-error">{error}</p>}
            <div className="form-group">
              <label>Category Name</label>
              <input className="form-control" required value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })} />
            </div>
            <div className="form-group">
              <label>Description</label>
              <textarea className="form-control" rows="5" value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })} />
            </div>
            <button className="btn btn-primary" disabled={saving}>
              {saving ? "Updating..." : "Update Category"}
            </button>
          </form>
        )}
      </main>
    </div>
  );
}

export default UpdateCategory;
