import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Star } from "lucide-react";
import Sidebar from "../components/Sidebar";
import api from "../services/api";

function AddReview() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await api.post("/reviews", {
        booking: id,
        rating,
        comment,
      });

      alert("Review submitted successfully!");
      navigate("/user/reviews");
    } catch (error) {
      setMessage(error.response?.data?.message || "Unable to submit review.");
    }
  };

  return (
    <div className="dashboard-layout">
      <Sidebar role="user" />
      <main className="dashboard-main">
        <div className="page-header">
          <h1>Write a Review</h1>
          <p>Share your experience with the service provider.</p>
        </div>

        <form className="form-card" onSubmit={handleSubmit}>
          <label>Your Rating</label>

          <div className="rating-select">
            {[1, 2, 3, 4, 5].map((number) => (
              <button
                type="button"
                key={number}
                onClick={() => setRating(number)}
                className={number <= rating ? "star-active" : "star-inactive"}
              >
                <Star fill={number <= rating ? "currentColor" : "none"} />
              </button>
            ))}
          </div>

          <p>{rating} out of 5 stars</p>

          <label>Your Review</label>
          <textarea
            rows="5"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Write your experience..."
            required
          />

          <button className="btn-primary" type="submit">
            Submit Review
          </button>

          {message && <p>{message}</p>}
        </form>
      </main>
    </div>
  );
}

export default AddReview;