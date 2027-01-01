
import { Link } from "react-router-dom";
import {
  Sparkles, Zap, Droplets, Wrench, Paintbrush,
  Truck, ArrowRight, ShieldCheck, Clock,
  BadgeCheck, Search, CalendarCheck, ThumbsUp
} from "lucide-react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const services = [
  {
    icon: Sparkles,
    title: "Home Cleaning",
    description: "Professional cleaning to keep every corner of your home fresh and spotless.",
    color: "blue",
    tag: "Popular",
    categoryId: "home-cleaning"
  },
  {
    icon: Zap,
    title: "Electrician",
    description: "Safe electrical repairs, installations and maintenance by experts.",
    color: "orange",
    categoryId: "electrician"
  },
  {
    icon: Droplets,
    title: "Plumbing",
    description: "Quick solutions for leaking taps, pipes and plumbing problems.",
    color: "green",
    categoryId: "plumbing"
  },
  {
    icon: Wrench,
    title: "Appliance Repair",
    description: "Reliable repair services for your everyday home appliances.",
    color: "purple",
    categoryId: "appliance-repair"
  },
  {
    icon: Paintbrush,
    title: "Painting",
    description: "Give your home a beautiful new look with professional painters.",
    color: "pink",
    categoryId: "painting"
  },
  {
    icon: Truck,
    title: "Moving Services",
    description: "Make relocation simple, safe and stress-free with expert movers.",
    color: "cyan",
    categoryId: "moving-services"
  }
];

function Home() {
  return (
    <>
      <Navbar />

      {/* HERO */}
      <section className="pro-hero">
        <div className="container pro-hero-grid">
          <div className="pro-hero-content">
            <span className="pro-eyebrow">
              <Sparkles size={15} /> YOUR HOME SERVICE PARTNER
            </span>

            <h1>
              Your Home Deserves
              <span> Better Care.</span>
            </h1>

            <p>
              Find trusted professionals for all your home service needs.
              Book easily, save time and enjoy quality services at your doorstep.
            </p>

            <div className="pro-hero-buttons">
              <Link to="/login" className="pro-primary-btn">
                Book a Service <ArrowRight size={18} />
              </Link>
              <Link to="/provider-register" className="pro-outline-btn">
                Become a Provider
              </Link>
            </div>

            <div className="pro-trust">
              <div className="pro-trust-icon">
                <ShieldCheck size={22} />
              </div>
              <div>
                <strong>Reliable Professionals</strong>
                <span>Quality service you can trust</span>
              </div>
            </div>
          </div>

          <div className="pro-hero-image">
            <img
              src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1100&q=85"
              alt="Professional home cleaning"
            />
            <div className="pro-floating-card">
              <div className="floating-check">
                <BadgeCheck size={23} />
              </div>
              <div>
                <strong>Quality Service</strong>
                <span>At your doorstep</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST FEATURES */}
      <section className="pro-features">
        <div className="container pro-feature-grid">
          <div><ShieldCheck /><strong>Trusted Professionals</strong><span>Reliable service experts</span></div>
          <div><Clock /><strong>Easy Booking</strong><span>Book in just a few clicks</span></div>
          <div><BadgeCheck /><strong>Quality Services</strong><span>Professional work standards</span></div>
          <div><ThumbsUp /><strong>Customer First</strong><span>Your satisfaction matters</span></div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="pro-services section-space">
        <div className="container">
          <div className="pro-section-heading">
            <span className="pro-eyebrow">OUR SERVICES</span>
            <h2>Everything Your Home <span>Needs.</span></h2>
            <p>
              From everyday maintenance to essential repairs,
              find the right professional for every task.
            </p>
          </div>

          <div className="pro-service-grid">
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <Link
                  to={`/category/${service.categoryId}`}
                  className="pro-service-card"
                  key={service.title}
                  style={{
                    textDecoration: "none",
                    color: "inherit"
                  }}
                >
                  {service.tag && (
                    <span className="pro-service-tag">
                      {service.tag}
                    </span>
                  )}

                  <div className={`pro-service-icon ${service.color}`}>
                    <Icon size={27} />
                  </div>

                  <h3>{service.title}</h3>

                  <p>{service.description}</p>

                  <span className="pro-service-link">
                    Explore Service <ArrowRight size={17} />
                  </span>
                </Link>
              );
            })}
          </div>

          <div className="pro-center-btn">
            <Link to="/login" className="pro-outline-btn">
              Explore All Services <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="pro-process section-space">
        <div className="container">
          <div className="pro-section-heading">
            <span className="pro-eyebrow">HOW IT WORKS</span>
            <h2>Book Your Service in <span>3 Easy Steps.</span></h2>
            <p>Getting professional help has never been this simple.</p>
          </div>

          <div className="pro-process-grid">
            <div className="pro-process-card">
              <div className="pro-step-icon">
                <Search size={28} />
              </div>
              <span className="pro-step-number">01</span>
              <h3>Choose a Service</h3>
              <p>
                Explore available categories and find the service your home needs.
              </p>
            </div>

            <div className="pro-process-card">
              <div className="pro-step-icon">
                <CalendarCheck size={28} />
              </div>
              <span className="pro-step-number">02</span>
              <h3>Book a Professional</h3>
              <p>
                Select your preferred provider and submit your booking request.
              </p>
            </div>

            <div className="pro-process-card">
              <div className="pro-step-icon">
                <ThumbsUp size={28} />
              </div>
              <span className="pro-step-number">03</span>
              <h3>Enjoy Your Service</h3>
              <p>
                Sit back, relax and enjoy professional service at your doorstep.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="pro-cta-section">
        <div className="container">
          <div className="pro-cta">
            <div>
              <span>LET'S MAKE LIFE EASIER</span>
              <h2>
                Your Home. Your Comfort.
                <br />
                Our Responsibility.
              </h2>
              <p>
                Join ServiceBook and discover a smarter way to manage your home services.
              </p>
            </div>

            <Link to="/register" className="pro-cta-button">
              Get Started <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default Home;
