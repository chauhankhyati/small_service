import { useEffect, useState } from "react";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";

function ProviderProfile() {
  const { user } = useAuth();
  const id = user?._id || user?.id;

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    experience: "",
    description: "",
  });
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!id) return;
    api.get(`/providers/${id}`)
      .then((res) => {
        const data = res.data.provider || res.data;
        setForm({
          name: data.name || "",
          email: data.email || "",
          phone: data.phone || "",
          address: data.address || "",
          experience: data.experience || "",
          description: data.description || "",
        });
      })
      .catch(console.error);
  }, [id]);

  const change = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    try {
      await api.put(`/providers/${id}`, form);
      setMessage("Profile updated successfully!");
    } catch (err) {
      setMessage(err.response?.data?.message || "Profile update failed.");
    }
  };

  return (
    <div className="page-container">
      <h1>My Provider Profile</h1>
      <form className="form-card" onSubmit={submit}>
        {Object.entries(form).map(([key, value]) => (
          <label key={key}>
            {key.charAt(0).toUpperCase() + key.slice(1)}
            {key === "description" ? (
              <textarea name={key} value={value} onChange={change} rows="4" />
            ) : (
              <input
                name={key}
                value={value}
                onChange={change}
                type={key === "email" ? "email" : "text"}
              />
            )}
          </label>
        ))}
        <button className="primary-btn">Save Profile</button>
        {message && <p>{message}</p>}
      </form>
    </div>
  );
}

export default ProviderProfile;