
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft, ArrowRight, CheckCircle, Clock,
  ShieldCheck, Star, Wrench
} from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import api from "../services/api";

function CategoryDetails() {
  const { categoryId } = useParams();

  const [category, setCategory] = useState(null);
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        setLoading(true);
        setError("");

        const [categoryRes, servicesRes] = await Promise.all([
          api.get(`/categories/${categoryId}`),
          api.get(`/services/category/${categoryId}`)
        ]);

        const categoryData =
          categoryRes.data.data || categoryRes.data;

        const serviceData =
          servicesRes.data.data || servicesRes.data;

        setCategory(categoryData.category || categoryData);
        setServices(
          Array.isArray(serviceData)
            ? serviceData
            : serviceData.services || []
        );
      } catch (err) {
        setError(
          err.response?.data?.message ||
          "Category details load થઈ શક્યા નથી."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchDetails();
  }, [categoryId]);

  const categoryName = category?.name || "Home Services";

  return (
    <>
      <Navbar />

      <section className="category-hero">
        <div className="category-hero-content">
          <Link to="/" className="category-back">
            <ArrowLeft size={17} /> Back to Home
          </Link>

          <span className="category-tag">
            PROFESSIONAL HOME SERVICES
          </span>

          <h1>{categoryName}</h1>

          <p>
            Find trusted professionals, explore services
            and book reliable experts for your home.
          </p>

          <a href="#category-services" className="category-hero-btn">
            Explore Services <ArrowRight size={18} />
          </a>
        </div>
      </section>

      <section className="category-benefits">
        <div>
          <ShieldCheck />
          <h3>Trusted Professionals</h3>
          <p>Find reliable service providers.</p>
        </div>
        <div>
          <Clock />
          <h3>Easy Booking</h3>
          <p>Book services at your convenience.</p>
        </div>
        <div>
          <CheckCircle />
          <h3>Quality Service</h3>
          <p>Get your work done professionally.</p>
        </div>
      </section>

      <section className="category-services-section" id="category-services">
        <div className="category-section-heading">
          <span>OUR SERVICES</span>
          <h2>Explore {categoryName} Services</h2>
          <p>Choose the service that matches your needs.</p>
        </div>

        {loading ? (
          <p className="category-message">Loading services...</p>
        ) : error ? (
          <p className="category-message category-error">{error}</p>
        ) : services.length === 0 ? (
          <div className="category-empty">
            <Wrench size={42} />
            <h3>No Services Available</h3>
            <p>Services for this category have not been added yet.</p>
          </div>
        ) : (
          <div className="category-service-grid">
            {services.map((service) => (
              <article className="category-service-card" key={service._id}>
                <div className="category-service-image">
                  {service.image ? (
                    <img src={service.image} alt={service.name} />
                  ) : (
                    <Wrench size={42} />
                  )}
                </div>

                <div className="category-service-info">
                  <div className="category-service-rating">
                    <Star size={15} fill="currentColor" />
                    Professional Service
                  </div>

                  <h3>{service.name}</h3>

                  <p>
                    {service.description ||
                      "Reliable and professional service for your home."}
                  </p>

                  <div className="category-service-bottom">
                    <strong>
                      ₹{service.price ?? service.charge ?? "Contact"}
                    </strong>

                    <Link to={`/user/bookings/create/${service._id}`}>
                      Book Now <ArrowRight size={16} />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <section className="category-cta">
        <h2>Need Help Choosing a Service?</h2>
        <p>Explore our available services and find the right professional.</p>
        <Link to="/user/services">
          View All Services <ArrowRight size={17} />
        </Link>
      </section>

      <Footer />
    </>
  );
}

export default CategoryDetails;
