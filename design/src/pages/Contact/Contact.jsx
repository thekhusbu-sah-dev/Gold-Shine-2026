import React, { useState } from "react";
import SectionTitle from "../../components/SectionTitle/SectionTitle";
import Button from "../../components/Button/Button";
import "./Contact.css";

/* ========================================
   CONTACT PAGE START
======================================== */
const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success' | 'error' | null

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSubmitting(true);
    // Simulate API request
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus("success");
      setFormData({
        name: "",
        email: "",
        phone: "",
        message: ""
      });
      setTimeout(() => setSubmitStatus(null), 5000);
    }, 2000);
  };

  return (
    <div className="contact-page-wrapper">
      
      {/* ========================================
         SECTION 1: INNER HERO BANNER
      ======================================== */}
      <section className="inner-banner">
        <div className="inner-banner-glow"></div>
        <SectionTitle 
          title="Contact Us"
          shadowText="Contact Us"
          subtitle="Get In Touch With Our Studio"
          showDivider={true}
          titleClassName="inner-banner-title"
        />
      </section>
      {/* ========================================
         SECTION 1: INNER HERO BANNER END
      ======================================== */}

      {/* ========================================
         SECTION 2: CONTACT DETAILS & FORM
      ======================================== */}
      <section className="contact-section">
        <div className="contact-grid">
          
          {/* Contact Details Column */}
          <div className="contact-info-col">
            <SectionTitle 
              title="Locate Boutique"
              shadowText="Locate Boutique"
              subtitle="Timeless Jewel Studio"
              showDivider={false}
            />
            <p className="contact-info-desc">
              Whether you want to pre-book a bespoke bridal consultation, inquire about our Signature Reserve gems, or request sizing assistance, our dedicated service team is here to assist you.
            </p>

            <div className="contact-methods">
              
              {/* Phone item */}
              <div className="contact-method-item">
                <div className="contact-method-icon">
                  <i className="fas fa-phone-alt"></i>
                </div>
                <div className="contact-method-text">
                  <h4>Call Us</h4>
                  <p>+91 9426650502 (Boutique helpline)</p>
                  <p>+91 9725150501 (Bespoke bookings)</p>
                </div>
              </div>

              {/* Email item */}
              <div className="contact-method-item">
                <div className="contact-method-icon">
                  <i className="fas fa-envelope"></i>
                </div>
                <div className="contact-method-text">
                  <h4>Email Us</h4>
                  <p>shivang.oza1995@gmail.com (Email Support)</p>
                  <p>www.shreejewelry.in (Official Website)</p>
                </div>
              </div>

              {/* Location item */}
              <div className="contact-method-item">
                <div className="contact-method-icon">
                  <i className="fas fa-map-marker-alt"></i>
                </div>
                <div className="contact-method-text">
                  <h4>Visit Boutique</h4>
                  <p>A-5 Ayojannagar society, Opp. Jivraj Mehta Hospital, Ahmedabad, Gujarat, India</p>
                  <p>Hours: Mon - Sat: 11:00 AM to 8:00 PM</p>
                </div>
              </div>

            </div>
          </div>

          {/* Contact Form Column */}
          <div className="contact-form-col" id="contact">
            <div className="contact-form-border">
              <div className="contact-form-card">
                <h3 className="contact-form-title">Send Inquire</h3>

                <form className="contact-form" onSubmit={handleFormSubmit}>
                  
                  {/* Name field */}
                  <div className="form-group">
                    <label className="form-label" htmlFor="contact-name">Full Name *</label>
                    <input 
                      type="text" 
                      id="contact-name"
                      name="name" 
                      className="form-input" 
                      placeholder="e.g. Aarav Sharma"
                      value={formData.name}
                      onChange={handleInputChange}
                      required 
                    />
                  </div>

                  {/* Email field */}
                  <div className="form-group">
                    <label className="form-label" htmlFor="contact-email">Email Address *</label>
                    <input 
                      type="email" 
                      id="contact-email"
                      name="email" 
                      className="form-input" 
                      placeholder="e.g. aarav@gmail.com"
                      value={formData.email}
                      onChange={handleInputChange}
                      required 
                    />
                  </div>

                  {/* Phone field */}
                  <div className="form-group">
                    <label className="form-label" htmlFor="contact-phone">Phone Number</label>
                    <input 
                      type="tel" 
                      id="contact-phone"
                      name="phone" 
                      className="form-input" 
                      placeholder="e.g. +91 98765 43210"
                      value={formData.phone}
                      onChange={handleInputChange}
                    />
                  </div>

                  {/* Message field */}
                  <div className="form-group">
                    <label className="form-label" htmlFor="contact-message">Your Message *</label>
                    <textarea 
                      id="contact-message"
                      name="message" 
                      className="form-textarea" 
                      placeholder="Inquire about gold, diamond rings, custom design sketch session..."
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                    ></textarea>
                  </div>

                  {/* Status displays */}
                  {submitStatus === "success" && (
                    <div style={{ color: "#d4a743", fontSize: "0.9rem", textAlign: "center" }}>
                      ✨ Thank you! Your inquire was successfully sent.
                    </div>
                  )}

                  {/* Submit Button */}
                  <Button 
                    text={isSubmitting ? "Sending..." : "Submit Inquire"} 
                    icon="✨" 
                    className="contact-submit-btn" 
                    loading={isSubmitting}
                    onClick={handleFormSubmit}
                  />

                </form>
              </div>
            </div>
          </div>

        </div>
      </section>
      {/* ========================================
         SECTION 2: CONTACT DETAILS & FORM END
      ======================================== */}

    </div>
  );
};
/* ========================================
   CONTACT PAGE END
======================================== */

export default Contact;
