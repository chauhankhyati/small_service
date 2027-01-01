import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";

function AddService() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    category: "",
  });
  const [message, setMessage] = useState("");

  useEffect(() => {
    api.get("/categories")
      .then((res) => setCategories(res.data.categories || res.data || []))
      .catch(console.error);
  }, []);

  const change = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/services", {
        ...form,
        price: Number(form.price),
        provider: user?._id || user?.id,
      });
      alert("Service added successfully!");
      navigate("/provider/services");
    } catch (err) {
      setMessage(err.response?.data?.message || "Unable to add service.");
    }
  };

  return (
    <div className="page-container">
      <h1>Add New Service</h1>
      <form className="form-card" onSubmit={submit}>
        <label>Service Name
          <input name="name" value={form.name} onChange={change} required />
        </label>
        <label>Category
          <select name="category" value={form.category} onChange={change} required>
            <option value="">Select Category</option>
            {categories.map((c) => (
              <option key={c._id} value={c._id}>{c.name}</option>
            ))}
          </select>
        </label>
        <label>Price
          <input type="number" min="0" name="price" value={form.price} onChange={change} required />
        </label>
        <label>Description
          <textarea name="description" rows="5" value={form.description} onChange={change} required />
        </label>
        <button className="primary-btn">Add Service</button>
        {message && <p>{message}</p>}
      </form>
    </div>
  );
}

export default AddService;