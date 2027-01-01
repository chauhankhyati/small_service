import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../services/api";

function UpdateBookingStatus() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [status, setStatus] = useState("accepted");
  const [message, setMessage] = useState("");

  useEffect(() => {
    api.get(`/bookings/${id}`)
      .then((res) => setStatus((res.data.booking || res.data).status || "accepted"))
      .catch(console.error);
  }, [id]);

  const submit = async (e) => {
    e.preventDefault();
    try {
      await api.patch(`/bookings/${id}/status`, { status });
      alert("Booking status updated!");
      navigate("/provider/bookings");
    } catch (err) {
      setMessage(err.response?.data?.message || "Status update failed.");
    }
  };

  return (
    <div className="page-container">
      <h1>Update Booking Status</h1>
      <form className="form-card" onSubmit={submit}>
        <label>Select Status
          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="accepted">Accepted</option>
            <option value="rejected">Rejected</option>
            <option value="completed">Completed</option>
          </select>
        </label>
        <button className="primary-btn">Update Status</button>
        {message && <p>{message}</p>}
      </form>
    </div>
  );
}

export default UpdateBookingStatus;