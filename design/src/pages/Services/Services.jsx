import React from "react";
import { Link } from "react-router-dom";
import SectionTitle from "../../components/SectionTitle/SectionTitle";
import Button from "../../components/Button/Button";
import "./Services.css";

/* ========================================
   SERVICES LOGIC START
======================================== */
const SERVICES_DATA = [
  {
    id: 1,
    icon: "fas fa-pencil-alt",
    title: "Custom Jewelry Design",
    desc: "Bespoke creations starting from hand sketches, 3D CAD modeling, to the final handcrafted masterpiece."
  },
  {
    id: 2,
    icon: "fas fa-hammer",
    title: "Jewelry Restoration & Repair",
    desc: "Resizing bands, repairing delicate prongs, laser soldering, and securing loose diamond settings."
  },
  {
    id: 3,
    icon: "fas fa-gem",
    title: "Gemstone Appraisal & Valuation",
    desc: "Accredited valuation services for insurance, certifications, and independent authenticity verification."
  },
  {
    id: 4,
    icon: "fas fa-sparkles",
    title: "Professional Polishing & Cleaning",
    desc: "Ultrasonic cleaning and high-shine steam treatments to restore the original luster of your gold and diamonds."
  },
  {
    id: 5,
    icon: "fas fa-coins",
    title: "Gold Exchange & Trade-ins",
    desc: "Trade in your vintage gold ornaments for modern boutique designs based on real-time market value."
  },
  {
    id: 6,
    icon: "fas fa-user-tie",
    title: "Private Bridal Consultation",
    desc: "Dedicated personal appointments with our senior gemologists to select or design the perfect wedding sets."
  }
];

const CHOOSE_US_DATA = [
  {
    id: 1,
    icon: "fas fa-certificate",
    title: "Certified Purity",
    desc: "We guarantee 100% BIS Hallmarked gold and GIA/IGI certified diamonds for absolute quality assurance."
  },
  {
    id: 2,
    icon: "fas fa-hands",
    title: "Generational Karigars",
    desc: "Our ornaments are handcrafted by master artisans who have inherited centuries-old crafting techniques."
  },
  {
    id: 3,
    icon: "fas fa-globe",
    title: "Ethically Sourced",
    desc: "We use strictly conflict-free diamonds and responsibly mined precious metals in all our jewelry designs."
  },
  {
    id: 4,
    icon: "fas fa-heart",
    title: "Lifetime Exchange",
    desc: "Protect your purchase with lifetime buyback, flexible direct exchanges, and free cleaning services."
  },
  {
    id: 5,
    icon: "fas fa-shield-alt",
    title: "Secure Insured Shipping",
    desc: "Boutique orders are delivered via specialized, fully-insured logistics services in discreet packaging."
  },
  {
    id: 6,
    icon: "fas fa-crown",
    title: "Bespoke Customization",
    desc: "Every custom order is built from scratch, ensuring a one-of-a-kind design that reflects your personality."
  }
];

const PROCESS_DATA = [
  { step: "01", name: "Consultation", desc: "Discussing inspiration, metal options, and selecting preferred diamonds/gemstones." },
  { step: "02", name: "CAD Modeling", desc: "Creating a high-precision digital 3D layout to inspect dimensions and proportions." },
  { step: "03", name: "Wax Prototype", desc: "Creating a physical 3D wax mold for the client to try on and approve for sizing." },
  { step: "04", name: "Gold Casting", desc: "Melting and casting the selected 18K or 22K gold into the customized mold." },
  { step: "05", name: "Stone Setting", desc: "Hand-setting every precious stone under microscope level magnification." },
  { step: "06", name: "Final Polish", desc: "Mirror-shine polishing, stamping with purity hallmarks, and final quality control." }
];

const STATS_DATA = [
  { id: 1, number: "5,000+", label: "Masterpieces Crafted" },
  { id: 2, number: "10,000+", label: "Happy Patrons" },
  { id: 3, number: "30+", label: "Years Legacy" },
  { id: 4, number: "100%", label: "Certified Purity" }
];
/* ========================================
   SERVICES LOGIC END
======================================== */

const Services = () => {
  return (
    <div className="services-page-wrapper">
      
      {/* =========================
          HERO SECTION START
      ========================= */}
      <section className="services-hero">
        <div className="services-hero-glow"></div>
        <SectionTitle 
          title="Our Services"
          shadowText="Our Services"
          subtitle="Crafting Timeless Artistry"
          showDivider={true}
          titleClassName="services-hero-title"
        />
        <p className="services-hero-desc">
          From bespoke custom commissions to professional cleaning and expert gemstone valuations, we offer premium jewelry services.
        </p>
        <div style={{ marginTop: "15px" }}>
          <a href="#services-grid">
            <Button text="Explore Services" icon="✨" />
          </a>
        </div>
      </section>
      {/* =========================
          HERO SECTION END
      ========================= */}

      {/* =========================
          SERVICES GRID SECTION START
      ========================= */}
      <section className="services-grid-section" id="services-grid">
        <div className="services-container">
          
          <SectionTitle 
            title="Premium Solutions"
            shadowText="Premium Solutions"
            subtitle="Explore Our Capabilities"
            showDivider={false}
          />

          <div className="services-cards-grid">
            {SERVICES_DATA.map((service, idx) => (
              <div 
                key={service.id} 
                className="service-card-border"
                style={{ transitionDelay: `${idx * 0.08}s` }}
              >
                <div className="service-card">
                  <div className="service-icon-wrap">
                    <i className={service.icon}></i>
                  </div>
                  <h4 className="service-title">{service.title}</h4>
                  <p className="service-desc">{service.desc}</p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>
      {/* =========================
          SERVICES GRID SECTION END
      ========================= */}

      {/* =========================
          WHY CHOOSE US SECTION START
      ========================= */}
      <section className="choose-us-section">
        <div className="services-container">
          
          <SectionTitle 
            title="Why Choose Us"
            shadowText="Why Choose Us"
            subtitle="Our Commitment To Excellence"
            showDivider={false}
          />

          <div className="choose-us-grid">
            {CHOOSE_US_DATA.map((item) => (
              <div key={item.id} className="choose-us-card">
                <div className="choose-us-icon">
                  <i className={item.icon}></i>
                </div>
                <h4 className="choose-us-title">{item.title}</h4>
                <p className="choose-us-desc">{item.desc}</p>
              </div>
            ))}
          </div>

        </div>
      </section>
      {/* =========================
          WHY CHOOSE US SECTION END
      ========================= */}

      {/* =========================
          OUR PROCESS SECTION START
      ========================= */}
      <section className="process-section">
        <div className="services-container">
          
          <SectionTitle 
            title="Our Process"
            shadowText="Our Process"
            subtitle="Generative Workflow Blueprint"
            showDivider={false}
          />

          <div className="process-timeline">
            {PROCESS_DATA.map((step) => (
              <div key={step.step} className="process-step">
                <div className="process-number">{step.step}</div>
                <h4 className="process-name">{step.name}</h4>
                <p className="process-desc">{step.desc}</p>
              </div>
            ))}
          </div>

        </div>
      </section>
      {/* =========================
          OUR PROCESS SECTION END
      ========================= */}

      {/* =========================
          PROJECT STATISTICS SECTION START
      ========================= */}
      <section className="stats-section">
        <div className="stats-grid">
          {STATS_DATA.map((stat) => (
            <div key={stat.id} className="stat-item">
              <div className="stat-number">{stat.number}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>
      {/* =========================
          PROJECT STATISTICS SECTION END
      ========================= */}

      {/* =========================
          CALL TO ACTION SECTION START
      ========================= */}
      <section className="services-cta-section">
        <div className="services-cta-container">
          <SectionTitle 
            title="Create Your Custom Masterpiece"
            shadowText="Create Your Custom Masterpiece"
            subtitle="Ready to Collaborate?"
            showDivider={false}
          />
          <p className="services-cta-desc">
            Partner with our lead designers and generational karigars to bring your dream jewelry design to life.
          </p>
          <div className="services-cta-buttons">
            <Link to="/contact">
              <Button text="Get Started" icon="✨" />
            </Link>
            <Link to="/contact" className="cta-secondary-btn">
              <Button text="Contact Us" icon="📞" />
            </Link>
          </div>
        </div>
      </section>
      {/* =========================
          CALL TO ACTION SECTION END
      ========================= */}

    </div>
  );
};

export default Services;
