
import { useEffect, useState } from "react";
import { Star } from "lucide-react";
import Sidebar from "../components/Sidebar";
import api from "../services/api";

function ViewReviews() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadReviews = async () => {
      try {
        const response = await api.get("/reviews");
        const data = response.data;
        setReviews(Array.isArray(data) ? data : data.reviews || data.data || []);
      } catch (err) {
        setError(err.response?.data?.message || "Reviews load થઈ શક્યા નથી.");
      } finally {
        setLoading(false);
      }
    };
    loadReviews();
  }, []);

  return (
    <div className="dashboard-layout">
      <Sidebar role="admin" />
      <main className="dashboard-main">
        <div className="page-header">
          <div><h1>View Reviews</h1><p>See customer feedback and ratings.</p></div>
          <span className="status-badge">Total Reviews: {reviews.length}</span>
        </div>
        {loading ? <p>Loading reviews...</p> : error ? <p>{error}</p> : (
          <div className="table-container">
            <table className="data-table">
              <thead><tr><th>#</th><th>Customer</th><th>Provider</th><th>Rating</th><th>Comment</th><th>Date</th></tr></thead>
              <tbody>
                {reviews.map((review, index) => (
                  <tr key={review._id || index}>
                    <td>{index + 1}</td>
                    <td>{review.user?.name || review.customer?.name || "—"}</td>
                    <td>{review.provider?.name || "—"}</td>
                    <td><span className="review-rating"><Star size={15} /> {review.rating ?? "—"}</span></td>
                    <td>{review.comment || review.review || "—"}</td>
                    <td>{review.createdAt ? new Date(review.createdAt).toLocaleDateString() : "—"}</td>
                  </tr>
                ))}
                {reviews.length === 0 && <tr><td colSpan="6">No reviews found.</td></tr>}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  );
}

export default ViewReviews;
