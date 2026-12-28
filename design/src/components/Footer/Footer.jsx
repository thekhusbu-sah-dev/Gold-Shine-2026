import React from "react";
import { Link } from "react-router-dom";

/* ========================================
   FOOTER START
======================================== */
const Footer = () => {
  return (
    <footer className="footer-wrap">
      <div className="footer-container">
        
        {/* Brand Column */}
        <div className="footer-col brand-col">
          <Link to="/" className="logo footer-logo">
            <div className="logo-icon" style={{ overflow: "hidden", background: "none", boxShadow: "none" }}>
              <img src="/assets/logo.png" alt="shreejewelstudio Logo" style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: "50%" }} />
            </div>
            <span>
              shree<b>jewelstudio</b>
            </span>
          </Link>
          <p className="footer-desc">
            Crafting timeless elegance and defining luxury with precision and passion since 1994. 
            Discover our exclusive collections of customized, bridal, silver, and antique jewelry.
          </p>
          <div className="footer-socials">
            <a href="#" className="social-icon" aria-label="Facebook">
              <i className="fab fa-facebook-f"></i>
            </a>
            <a href="#" className="social-icon" aria-label="Instagram">
              <i className="fab fa-instagram"></i>
            </a>
            <a href="#" className="social-icon" aria-label="Twitter">
              <i className="fab fa-twitter"></i>
            </a>
            <a href="#" className="social-icon" aria-label="Pinterest">
              <i className="fab fa-pinterest-p"></i>
            </a>
          </div>
        </div>

        {/* Quick Links Column */}
        <div className="footer-col">
          <h4 className="footer-heading">Quick Links</h4>
          <ul className="footer-links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/collection">Collections</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        {/* Categories Column */}
        <div className="footer-col">
          <h4 className="footer-heading">Categories</h4>
          <ul className="footer-links">
            <li><Link to="/category/rings">Rings</Link></li>
            <li><Link to="/category/earrings">Earrings</Link></li>
            <li><Link to="/category/necklaces">Necklaces</Link></li>
            <li><Link to="/category/necklacesets">Necklace Sets</Link></li>
          </ul>
        </div>

        {/* Contact Info Column */}
        <div className="footer-col contact-col">
          <h4 className="footer-heading">Boutique Address</h4>
          <p className="footer-info">
            <i className="fas fa-map-marker-alt"></i> A-5 Ayojannagar society, Opp. Jivraj Mehta Hospital, Ahmedabad, Gujarat, India
          </p>
          <p className="footer-info">
            <i className="fas fa-phone-alt"></i> +91 9426650502 | +91 9725150501
          </p>
          <p className="footer-info">
            <i className="fas fa-envelope"></i> shivang.oza1995@gmail.com
          </p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} shreejewelstudio. All Rights Reserved.</p>
        <p className="footer-author">Timeless Elegance &bull; Handcrafted Luxury</p>
      </div>
    </footer>
  );
};
/* ========================================
   FOOTER END
======================================== */

export default Footer;
