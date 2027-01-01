
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { LockKeyhole, Mail, ArrowRight } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";

function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await api.post("/auth/login", form);
      const result = response.data.data || response.data;
      const token = result.token;
      const user = result.user;

      if (!token || !user) {
        throw new Error("Token or user not found in backend login response.");
      }

      login(user, token);

      const path = user.role === "admin"
        ? "/admin/dashboard"
        : user.role === "provider"
        ? "/provider/dashboard"
        : "/user/dashboard";

      navigate(path);
    } catch (err) {
      setError(err.response?.data?.message || err.message || "Login failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <section className="auth-page">
        <div className="auth-card">
          <div className="auth-heading">
            <div className="auth-icon"><LockKeyhole size={27} /></div>
            <h1>Welcome Back!</h1>
            <p>Login to your ServiceBook account.</p>
          </div>

          {error && <div className="form-error">{error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Email Address</label>
              <div className="input-icon-wrap">
                <Mail size={18} />
                <input className="form-control" type="email" required
                  placeholder="Enter your email" value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })} />
              </div>
            </div>

            <div className="form-group">
              <label>Password</label>
              <div className="input-icon-wrap">
                <LockKeyhole size={18} />
                <input className="form-control" type="password" required
                  placeholder="Enter your password" value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })} />
              </div>
            </div>

            <button className="btn btn-primary auth-submit" disabled={loading}>
              {loading ? "Logging in..." : "Login to Account"}
              {!loading && <ArrowRight size={18} />}
            </button>
          </form>

          <div className="auth-footer">
            Don't have an account? <Link to="/register">Create Account</Link>
          </div>
          <p className="auth-provider-link">
            Want to provide services? <Link to="/provider-register">Join as Provider</Link>
          </p>
        </div>
      </section>
      <Footer />
    </>
  );
}

export default Login;
