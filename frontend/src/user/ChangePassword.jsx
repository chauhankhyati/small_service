import { useState } from "react";
import Sidebar from "../components/Sidebar";
import api from "../services/api";

function ChangePassword() {
  const [form, setForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (form.newPassword !== form.confirmPassword) {
      setMessage("New password and confirm password do not match.");
      return;
    }

    try {
      await api.put("/users/change-password", {
        currentPassword: form.currentPassword,
        newPassword: form.newPassword,
      });

      setMessage("Password changed successfully!");
      setForm({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });
    } catch (error) {
      setMessage(error.response?.data?.message || "Unable to change password.");
    }
  };

  return (
    <div className="dashboard-layout">
      <Sidebar role="user" />
      <main className="dashboard-main">
        <div className="page-header">
          <h1>Change Password</h1>
          <p>Keep your account secure with a strong password.</p>
        </div>

        <form className="form-card" onSubmit={handleSubmit}>
          <label>Current Password</label>
          <input
            type="password"
            value={form.currentPassword}
            onChange={(e) =>
              setForm({ ...form, currentPassword: e.target.value })
            }
            required
          />

          <label>New Password</label>
          <input
            type="password"
            value={form.newPassword}
            onChange={(e) =>
              setForm({ ...form, newPassword: e.target.value })
            }
            minLength="6"
            required
          />

          <label>Confirm New Password</label>
          <input
            type="password"
            value={form.confirmPassword}
            onChange={(e) =>
              setForm({ ...form, confirmPassword: e.target.value })
            }
            required
          />

          <button type="submit" className="btn-primary">
            Change Password
          </button>

          {message && <p>{message}</p>}
        </form>
      </main>
    </div>
  );
}

export default ChangePassword;