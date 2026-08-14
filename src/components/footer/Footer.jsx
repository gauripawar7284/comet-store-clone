import "./Footer.css";
import {
  FaWhatsapp,
  FaInstagram,
  FaLinkedinIn,
  FaRegEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";
import { FiGlobe, FiStar } from "react-icons/fi";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Left */}
        <div className="footer-column">
          <h3>
            <FaRegEnvelope /> GET IN TOUCH
          </h3>

          <p>
            <strong>Whatsapp:</strong>{" "}
            <a href="https://wa.me/919606081463">+91 9606081463</a>
          </p>

          <p>
            <strong>Support:</strong>{" "}
            <a href="mailto:hello@wearcomet.com">hello@wearcomet.com</a>
          </p>

          <p>
            <strong>Gifting and Corporate Orders:</strong>{" "}
            <a href="mailto:bulkorders@wearcomet.com">
              bulkorders@wearcomet.com
            </a>
          </p>

          <p>
            <strong>Marketing & Partnership:</strong>{" "}
            <a href="mailto:partnerships@wearcomet.com">
              partnerships@wearcomet.com
            </a>
          </p>

          <p>
            <strong>Careers:</strong> <a href="/">Apply Here</a>
          </p>

          <hr />

          <h3>
            <FaMapMarkerAlt /> REACH US
          </h3>

          <p className="address">
            3rd Floor, No.616, 15th Main Rd, 4th Block,
            <br />
            Koramangala, Bengaluru, Karnataka 560034
          </p>

          <div className="country">
            <FiGlobe />
            <span>India</span>
          </div>
        </div>

        {/* Middle */}
        <div className="footer-column">
          <h3>
            <FiGlobe /> SOCIAL
          </h3>

          <div className="social-icons">
            <a href="/">
              <FaInstagram />
            </a>

            <a href="/">
              <FaLinkedinIn />
            </a>
          </div>

          <hr />

          <h3>
            <FiStar /> ABOUT US
          </h3>

          <ul>
            <li>
              <a href="/">ABOUT US</a>
            </li>
            <li>
              <a href="/">COMET DESIGN LAB</a>
            </li>
            <li>
              <a href="/">THE VAULT</a>
            </li>
            <li>
              <a href="/">THE GARAGE</a>
            </li>
          </ul>
        </div>

        {/* Right */}
        <div className="footer-column">
          <h3>
            <FiGlobe /> QUICK LINKS
          </h3>

          <ul>
            <li>
              <a href="/">HOME</a>
            </li>
            <li>
              <a href="/">STORE LOCATOR</a>
            </li>
            <li>
              <a href="/">RETURN AND EXCHANGE PORTAL</a>
            </li>
            <li>
              <a href="/">CONTACT US</a>
            </li>
            <li>
              <a href="/">CARE</a>
            </li>
            <li>
              <a href="/">FAQ</a>
            </li>
            <li>
              <a href="/">FIND YOUR SILHOUETTE</a>
            </li>
            <li>
              <a href="/">BRAND ASSETS</a>
            </li>
            <li>
              <a href="/">T&C</a>
            </li>
            <li>
              <a href="/">RETURN EXCHANGE AND REFUND POLICY</a>
            </li>
            <li>
              <a href="/">PRIVACY POLICY</a>
            </li>
            <li>
              <a href="/">SHIPPING POLICY</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        © 2026, Grails Marketing Private Limited. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;
