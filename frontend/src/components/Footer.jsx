import { useState } from "react";
import {
  Globe,
  Camera,
  MessageCircle,
  Share2,
  ArrowRight,
} from "lucide-react";

function Footer() {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e) => {
    e.preventDefault();
    alert("Thank you for subscribing!");
    setEmail("");
  };

  return (
    <footer className="pro-footer">
      <div className="footer-container">

        <div className="footer-top">
          <div className="footer-logo">
            <a href="/">Service<span>Hub.</span></a>
          </div>

          <div className="footer-social">
            <span>Connect With Us :</span>
            <a href="#" aria-label="Website"><Globe /></a>
            <a href="#" aria-label="Instagram"><Camera /></a>
            <a href="#" aria-label="Community"><MessageCircle /></a>
            <a href="#" aria-label="Share"><Share2 /></a>
          </div>
        </div>

        <div className="footer-content">
          <div className="footer-column">
            <h3>Company</h3>
            <ul>
              <li><a href="/">Home</a></li>
              <li><a href="/services">Our Services</a></li>
              <li><a href="/providers">Find Providers</a></li>
              <li><a href="/login">Book Appointment</a></li>
            </ul>
          </div>

          <div className="footer-column">
            <h3>Our Services</h3>
            <ul>
              <li><a href="/services">Home Cleaning</a></li>
              <li><a href="/services">Plumbing</a></li>
              <li><a href="/services">Electrical Work</a></li>
              <li><a href="/services">Painting</a></li>
              <li><a href="/services">AC Repair</a></li>
            </ul>
          </div>

          <div className="footer-column">
            <h3>We Serve In</h3>
            <ul>
              <li><a href="#">Vadodara</a></li>
              <li><a href="#">Ahmedabad</a></li>
              <li><a href="#">Surat</a></li>
              <li><a href="#">Rajkot</a></li>
              <li><a href="#">Anand</a></li>
            </ul>
          </div>

          <div className="footer-column newsletter-column">
            <h3>Newsletter</h3>

            <form onSubmit={handleSubscribe} className="newsletter-form">
              <input
                type="email"
                placeholder="Your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />

              <button type="submit">
                SUBSCRIBE <ArrowRight size={16} />
              </button>
            </form>

            <p>
              Get the latest updates, special offers and trusted
              home service recommendations directly in your inbox.
            </p>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            Copyright © {new Date().getFullYear()} ServiceHub.
            All Rights Reserved
          </p>

          <div className="footer-legal">
            <a href="#">Legal</a>
            <a href="#">Terms Of Service</a>
            <a href="#">Privacy Policy</a>
            <a href="#">Contact Us</a>
          </div>
        </div>

      </div>
    </footer>
  );
}

export default Footer;