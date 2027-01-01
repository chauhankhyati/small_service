import { useEffect, useState } from "react";
import { Star } from "lucide-react";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";

function ViewReviews() {
  const { user } = useAuth();
  const id = user?._id || user?.id;
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    api.get(`/reviews/provider/${id}`)
      .then((res) => setReviews(res.data.reviews || res.data || []))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [id]);

  return (
    <div className="page-container">
      <h1>Customer Reviews</h1>
      {loading ? <p>Loading reviews...</p> : (
        <div className="service-grid">
          {reviews.map((r) => (
            <div className="dashboard-card" key={r._id}>
              <h3>{r.user?.name || r.customer?.name || "Customer"}</h3>
              <p><Star size={16} fill="#E9A23B" color="#E9A23B" /> {r.rating}/5</p>
              <p>{r.comment || r.review || "No comment provided."}</p>
              <small>{r.createdAt ? new Date(r.createdAt).toLocaleDateString() : ""}</small>
            </div>
          ))}
        </div>
      )}
      {!loading && reviews.length === 0 && <p>No reviews available.</p>}
    </div>
  );
}

export default ViewReviews;