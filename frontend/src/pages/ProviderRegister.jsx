
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  BriefcaseBusiness,
  UserRound,
  Mail,
  Phone,
  LockKeyhole,
  MapPin
} from "lucide-react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import api from "../services/api";

function ProviderRegister() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    serviceCategory: "",
    address: "",
    experience: ""
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      setLoading(true);

      const response = await api.post("/providers/register", {
        name: form.name,
        email: form.email.trim().toLowerCase(),
        phone: form.phone,
        password: form.password,
        category: form.serviceCategory,
        address: form.address,
        experience: form.experience
      });

      setSuccess(
        response.data.message ||
        "Provider registration successful! Please login."
      );

      setForm({
        name: "",
        email: "",
        phone: "",
        password: "",
        confirmPassword: "",
        serviceCategory: "",
        address: "",
        experience: ""
      });

      setTimeout(() => {
        navigate("/login");
      }, 2000);

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Provider registration failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />

      <section className="auth-page">
        <div className="auth-card provider-register-card">

          <div className="auth-heading">
            <div className="auth-icon">
              <BriefcaseBusiness size={27} />
            </div>

            <h1>Become a Service Provider</h1>
            <p>Register your business and connect with customers.</p>
          </div>

          {error && (
            <div className="form-error">
              {error}
            </div>
          )}

          {success && (
            <div className="form-success">
              {success}
            </div>
          )}

          <form onSubmit={handleSubmit}>

            <div className="form-group">
              <label>Full Name</label>

              <div className="input-icon-wrap">
                <UserRound size={18} />

                <input
                  className="form-control"
                  required
                  placeholder="Your full name"
                  value={form.name}
                  onChange={(e) =>
                    setForm({ ...form, name: e.target.value })
                  }
                />
              </div>
            </div>

            <div className="form-group">
              <label>Email</label>

              <div className="input-icon-wrap">
                <Mail size={18} />

                <input
                  className="form-control"
                  type="email"
                  required
                  placeholder="Email address"
                  value={form.email}
                  onChange={(e) =>
                    setForm({ ...form, email: e.target.value })
                  }
                />
              </div>
            </div>

            <div className="form-group">
              <label>Phone</label>

              <div className="input-icon-wrap">
                <Phone size={18} />

                <input
                  className="form-control"
                  type="tel"
                  required
                  placeholder="Phone number"
                  value={form.phone}
                  onChange={(e) =>
                    setForm({ ...form, phone: e.target.value })
                  }
                />
              </div>
            </div>

            <div className="form-group">
              <label>Service Category</label>

              <select
                className="form-control"
                required
                value={form.serviceCategory}
                onChange={(e) =>
                  setForm({
                    ...form,
                    serviceCategory: e.target.value
                  })
                }
              >
                <option value="">Select category</option>
                <option value="Cleaning">Cleaning</option>
                <option value="Plumbing">Plumbing</option>
                <option value="Electrical">Electrical</option>
                <option value="Carpentry">Carpentry</option>
                <option value="Painting">Painting</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="form-group">
              <label>Business Address</label>

              <div className="input-icon-wrap">
                <MapPin size={18} />

                <input
                  className="form-control"
                  required
                  placeholder="Your address"
                  value={form.address}
                  onChange={(e) =>
                    setForm({ ...form, address: e.target.value })
                  }
                />
              </div>
            </div>

            <div className="form-group">
              <label>Experience (Years)</label>

              <input
                className="form-control"
                type="number"
                min="0"
                required
                value={form.experience}
                onChange={(e) =>
                  setForm({ ...form, experience: e.target.value })
                }
              />
            </div>

            <div className="form-group">
              <label>Password</label>

              <div className="input-icon-wrap">
                <LockKeyhole size={18} />

                <input
                  className="form-control"
                  type="password"
                  minLength="6"
                  required
                  value={form.password}
                  onChange={(e) =>
                    setForm({ ...form, password: e.target.value })
                  }
                />
              </div>
            </div>

            <div className="form-group">
              <label>Confirm Password</label>

              <input
                className="form-control"
                type="password"
                required
                value={form.confirmPassword}
                onChange={(e) =>
                  setForm({
                    ...form,
                    confirmPassword: e.target.value
                  })
                }
              />
            </div>

            <button
              className="btn btn-primary auth-submit"
              type="submit"
              disabled={loading}
            >
              {loading ? "Registering..." : "Register as Provider"}
            </button>

          </form>

          <div className="auth-footer">
            Already have an account? <Link to="/login">Login</Link>
          </div>

        </div>
      </section>

      <Footer />
    </>
  );
}

export default ProviderRegister;
