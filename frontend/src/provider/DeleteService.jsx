import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../services/api";

function DeleteService() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [message, setMessage] = useState("");

  const remove = async () => {
    try {
      await api.delete(`/services/${id}`);
      alert("Service deleted successfully!");
      navigate("/provider/services");
    } catch (err) {
      setMessage(err.response?.data?.message || "Unable to delete service.");
    }
  };

  return (
    <div className="page-container">
      <div className="form-card">
        <h1>Delete Service</h1>
        <p>Are you sure you want to delete this service?</p>
        <button className="danger-btn" onClick={remove}>Yes, Delete</button>
        <button className="secondary-btn" onClick={() => navigate("/provider/services")}>Cancel</button>
        {message && <p>{message}</p>}
      </div>
    </div>
  );
}

export default DeleteService;