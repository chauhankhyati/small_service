import { useState } from "react";
import api from "../services/api";

function ChangePassword() {
  const [form, setForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [message, setMessage] = useState("");

  const change = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();

    if (form.newPassword !== form.confirmPassword) {
      setMessage("New password and confirm password do not match.");
      return;
    }

    try {
      await api.put("/auth/change-password", {
        currentPassword: form.currentPassword,
        newPassword: form.newPassword,
      });
      setMessage("Password changed successfully!");
      setForm({ currentPassword: "", newPassword: "", confirmPassword: "" });
    } catch (err) {
      setMessage(err.response?.data?.message || "Password change failed.");
    }
  };

  return (
    <div className="page-container">
      <h1>Change Password</h1>
      <form className="form-card" onSubmit={submit}>
        <label>Current Password
          <input type="password" name="currentPassword" value={form.currentPassword} onChange={change} required />
        </label>
        <label>New Password
          <input type="password" name="newPassword" value={form.newPassword} onChange={change} minLength="6" required />
        </label>
        <label>Confirm New Password
          <input type="password" name="confirmPassword" value={form.confirmPassword} onChange={change} minLength="6" required />
        </label>
        <button className="primary-btn">Change Password</button>
        {message && <p>{message}</p>}
      </form>
    </div>
  );
}

export default ChangePassword;