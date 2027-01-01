import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import api from "../services/api";

function CancelBooking() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [reason, setReason] = useState("");
  const [message, setMessage] = useState("");

  const handleCancel = async () => {
    try {
      await api.put(`/bookings/${id}/cancel`, { reason });
      alert("Booking cancelled successfully.");
      navigate("/user/bookings");
    } catch (error) {
      setMessage(error.response?.data?.message || "Unable to cancel booking.");
    }
  };

  return (
    <div className="dashboard-layout">
      <Sidebar role="user" />
      <main className="dashboard-main">
        <div className="page-header">
          <h1>Cancel Booking</h1>
          <p>Please provide a reason for cancellation.</p>
        </div>

        <div className="form-card">
          <label>Cancellation Reason</label>
          <textarea
            rows="5"
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            placeholder="Enter cancellation reason..."
          />

          <button className="btn-danger" onClick={handleCancel}>
            Confirm Cancellation
          </button>

          <button
            className="btn-secondary"
            onClick={() => navigate("/user/bookings")}
          >
            Go Back
          </button>

          {message && <p>{message}</p>}
        </div>
      </main>
    </div>
  );
}

export default CancelBooking;