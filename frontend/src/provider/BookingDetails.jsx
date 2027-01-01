import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import api from "../services/api";

function BookingDetails() {
  const { id } = useParams();
  const [booking, setBooking] = useState(null);

  useEffect(() => {
    api.get(`/bookings/${id}`)
      .then((res) => setBooking(res.data.booking || res.data))
      .catch(console.error);
  }, [id]);

  if (!booking) return <div className="page-container">Loading booking...</div>;

  return (
    <div className="page-container">
      <h1>Booking Details</h1>
      <div className="form-card">
        <h2>{booking.service?.name || booking.serviceName || "Service Booking"}</h2>
        <p><b>Customer:</b> {booking.user?.name || booking.customer?.name || "—"}</p>
        <p><b>Phone:</b> {booking.user?.phone || booking.customer?.phone || "—"}</p>
        <p><b>Date:</b> {booking.bookingDate ? new Date(booking.bookingDate).toLocaleDateString() : "—"}</p>
        <p><b>Address:</b> {booking.address || "—"}</p>
        <p><b>Price:</b> ₹{booking.price || "—"}</p>
        <p><b>Status:</b> {booking.status}</p>
        <div className="action-row">
          <Link to={`/provider/bookings/accept/${booking._id}`}>Accept</Link>
          <Link to={`/provider/bookings/reject/${booking._id}`}>Reject</Link>
          <Link to={`/provider/bookings/update/${booking._id}`}>Update Status</Link>
        </div>
      </div>
    </div>
  );
}

export default BookingDetails;