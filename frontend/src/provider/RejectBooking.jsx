import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../services/api";

function RejectBooking() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [message, setMessage] = useState("");

  const reject = async () => {
    try {
      await api.patch(`/bookings/${id}/status`, { status: "rejected" });
      alert("Booking rejected.");
      navigate("/provider/bookings");
    } catch (err) {
      setMessage(err.response?.data?.message || "Unable to reject booking.");
    }
  };

  return (
    <div className="page-container">
      <div className="form-card">
        <h1>Reject Booking</h1>
        <p>Are you sure you want to reject this booking?</p>
        <button className="danger-btn" onClick={reject}>Confirm Reject</button>
        <button className="secondary-btn" onClick={() => navigate(-1)}>Cancel</button>
        {message && <p>{message}</p>}
      </div>
    </div>
  );
}

export default RejectBooking;