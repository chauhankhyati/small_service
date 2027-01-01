
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { AlertTriangle } from "lucide-react";
import Sidebar from "../components/Sidebar";
import api from "../services/api";

function DeleteCategory() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [category, setCategory] = useState(null);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadCategory = async () => {
      try {
        const response = await api.get(`/categories/${id}`);
        const data = response.data.category || response.data.data || response.data;
        setCategory(data);
      } catch (err) {
        setError(err.response?.data?.message || "Category મળી નથી.");
      } finally {
        setLoading(false);
      }
    };
    loadCategory();
  }, [id]);

  const handleDelete = async () => {
    setDeleting(true);
    setError("");
    try {
      await api.delete(`/categories/${id}`);
      alert("Category deleted successfully.");
      navigate("/admin/categories");
    } catch (err) {
      setError(err.response?.data?.message || "Category delete થઈ શકી નથી.");
      setDeleting(false);
    }
  };

  return (
    <div className="dashboard-layout">
      <Sidebar role="admin" />
      <main className="dashboard-main">
        <div className="page-header">
          <div><h1>Delete Category</h1><p>Remove a category from the system.</p></div>
        </div>
        <div className="content-card">
          {loading ? <p>Loading category...</p> : (
            <>
              <AlertTriangle size={38} color="#DC5555" />
              <h2>Are you sure?</h2>
              <p>
                તમે <strong>{category?.name || category?.categoryName || "આ category"}</strong> delete કરવા જઈ રહ્યા છો.
                આ action પાછું ફેરવી શકાશે નહીં.
              </p>
              {error && <p className="form-error">{error}</p>}
              <div className="quick-actions">
                <button className="btn btn-danger" onClick={handleDelete} disabled={deleting}>
                  {deleting ? "Deleting..." : "Yes, Delete"}
                </button>
                <button className="btn btn-secondary" onClick={() => navigate("/admin/categories")}>
                  Cancel
                </button>
              </div>
            </>
          )}
        </div>
      </main>
    </div>
  );
}

export default DeleteCategory;
