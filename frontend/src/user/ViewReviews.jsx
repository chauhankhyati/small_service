import { useEffect, useState } from "react";
import { Star } from "lucide-react";
import Sidebar from "../components/Sidebar";
import api from "../services/api";

function ViewReviews() {
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    api.get("/reviews")
      .then((res) => setReviews(res.data.reviews || res.data || []))
      .catch((error) => console.error(error));
  }, []);

  return (
    <div className="dashboard-layout">
      <Sidebar role="user" />
      <main className="dashboard-main">
        <div className="page-header">
          <h1>My Reviews</h1>
          <p>View reviews and feedback.</p>
        </div>

        <div className="service-grid">
          {reviews.map((review) => (
            <div className="service-card" key={review._id}>
              <div className="review-rating">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    size={18}
                    fill={star <= review.rating ? "currentColor" : "none"}
                  />
                ))}
              </div>

              <h3>{review.user?.name || "Customer"}</h3>
              <p>{review.comment}</p>
              <small>
                {review.createdAt
                  ? new Date(review.createdAt).toLocaleDateString()
                  : ""}
              </small>
            </div>
          ))}
        </div>

        {reviews.length === 0 && <p>No reviews found.</p>}
      </main>
    </div>
  );
}

export default ViewReviews;