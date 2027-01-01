
import { useState } from "react";
import Sidebar from "../components/Sidebar";
import api from "../services/api";

function ChangePassword() {
  const [form, setForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: ""
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (form.newPassword !== form.confirmPassword) {
      setError("New password અને confirm password સરખા હોવા જોઈએ.");
      return;
    }

    if (form.newPassword.length < 6) {
      setError("Password ઓછામાં ઓછો 6 characters નો હોવો જોઈએ.");
      return;
    }

    setLoading(true);
    try {
      await api.put("/users/change-password", {
        currentPassword: form.currentPassword,
        newPassword: form.newPassword
      });
      alert("Password changed successfully.");
      setForm({ currentPassword: "", newPassword: "", confirmPassword: "" });
    } catch (err) {
      setError(err.response?.data?.message || "Password change થઈ શક્યો નથી. Backend route ચકાસો.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="dashboard-layout">
      <Sidebar role="admin" />
      <main className="dashboard-main">
        <div className="page-header">
          <div><h1>Change Password</h1><p>Update your admin account password.</p></div>
        </div>

        <form className="content-card form-card" onSubmit={handleSubmit}>
          {error && <p className="form-error">{error}</p>}
          <div className="form-group">
            <label>Current Password</label>
            <input className="form-control" type="password" required
              value={form.currentPassword}
              onChange={(e) => setForm({ ...form, currentPassword: e.target.value })} />
          </div>
          <div className="form-group">
            <label>New Password</label>
            <input className="form-control" type="password" required
              value={form.newPassword}
              onChange={(e) => setForm({ ...form, newPassword: e.target.value })} />
          </div>
          <div className="form-group">
            <label>Confirm New Password</label>
            <input className="form-control" type="password" required
              value={form.confirmPassword}
              onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })} />
          </div>
          <button className="btn btn-primary" disabled={loading}>
            {loading ? "Updating..." : "Change Password"}
          </button>
        </form>
      </main>
    </div>
  );
}

export default ChangePassword;
