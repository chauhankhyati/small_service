import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../services/api";

function UpdateService() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", description: "", price: "" });
  const [message, setMessage] = useState("");

  useEffect(() => {
    api.get(`/services/${id}`)
      .then((res) => {
        const s = res.data.service || res.data;
        setForm({
          name: s.name || "",
          description: s.description || "",
          price: s.price || "",
        });
      })
      .catch(console.error);
  }, [id]);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    try {
      await api.put(`/services/${id}`, { ...form, price: Number(form.price) });
      alert("Service updated!");
      navigate("/provider/services");
    } catch (err) {
      setMessage(err.response?.data?.message || "Update failed.");
    }
  };

  return (
    <div className="page-container">
      <h1>Update Service</h1>
      <form className="form-card" onSubmit={submit}>
        <label>Service Name
          <input name="name" value={form.name} onChange={change} required />
        </label>
        <label>Description
          <textarea name="description" value={form.description} onChange={change} required />
        </label>
        <label>Price
          <input type="number" name="price" value={form.price} onChange={change} required />
        </label>
        <button className="primary-btn">Update Service</button>
        {message && <p>{message}</p>}
      </form>
    </div>
  );
}

export default UpdateService;