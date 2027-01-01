import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../services/api";

function AcceptBooking() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [message, setMessage] = useState("");

  const accept = async () => {
    try {
      await api.patch(`/bookings/${id}/status`, { status: "accepted" });
      alert("Booking accepted!");
      navigate("/provider/bookings");
    } catch (err) {
      setMessage(err.response?.data?.message || "Unable to accept booking.");
    }
  };

  return (
    <div className="page-container">
      <div className="form-card">
        <h1>Accept Booking</h1>
        <p>Do you want to accept this booking?</p>
        <button className="primary-btn" onClick={accept}>Confirm Accept</button>
        <button className="secondary-btn" onClick={() => navigate(-1)}>Cancel</button>
        {message && <p>{message}</p>}
      </div>
    </div>
  );
}

export default AcceptBooking;