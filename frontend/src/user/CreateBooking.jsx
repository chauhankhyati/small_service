import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import api from "../services/api";

function CreateBooking() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    bookingDate: "",
    address: "",
    description: "",
  });
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await api.post("/bookings", {
        service: id,
        bookingDate: form.bookingDate,
        address: form.address,
        description: form.description,
      });

      alert("Booking created successfully!");
      navigate("/user/bookings");
    } catch (error) {
      setMessage(error.response?.data?.message || "Booking failed.");
    }
  };

  return (
    <div className="dashboard-layout">
      <Sidebar role="user" />
      <main className="dashboard-main">
        <div className="page-header">
          <h1>Create Booking</h1>
          <p>Fill in the details to book your service.</p>
        </div>

        <form className="form-card" onSubmit={handleSubmit}>
          <label>Booking Date</label>
          <input
            type="date"
            min={new Date().toISOString().split("T")[0]}
            value={form.bookingDate}
            onChange={(e) =>
              setForm({ ...form, bookingDate: e.target.value })
            }
            required
          />

          <label>Service Address</label>
          <textarea
            value={form.address}
            onChange={(e) =>
              setForm({ ...form, address: e.target.value })
            }
            placeholder="Enter your complete address"
            required
          />

          <label>Additional Description</label>
          <textarea
            value={form.description}
            onChange={(e) =>
              setForm({ ...form, description: e.target.value })
            }
            placeholder="Describe your service requirements"
          />

          <button className="btn-primary" type="submit">
            Confirm Booking
          </button>

          {message && <p>{message}</p>}
        </form>
      </main>
    </div>
  );
}

export default CreateBooking;