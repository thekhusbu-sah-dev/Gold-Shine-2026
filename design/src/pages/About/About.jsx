import React from "react";
import SectionTitle from "../../components/SectionTitle/SectionTitle";
import "./About.css";

/* ========================================
   ABOUT PAGE START
======================================== */
const About = () => {
  return (
    <div className="about-page-wrapper">
      
      {/* ========================================
         SECTION 1: INNER HERO BANNER
      ======================================== */}
      <section className="inner-banner">
        <div className="inner-banner-glow"></div>
        <SectionTitle 
          title="About Our Studio"
          shadowText="About Our Studio"
          subtitle="Generations of Craftsmanship"
          showDivider={true}
          titleClassName="inner-banner-title"
        />
      </section>
      {/* ========================================
         SECTION 1: INNER HERO BANNER END
      ======================================== */}

      {/* ========================================
         SECTION 2: COMPANY STORY
      ======================================== */}
      <section className="company-story-section">
        <div className="story-grid">
          
          {/* Story Visual Panel */}
          <div className="story-visual">
            <img 
              src="/assets/main-images/necklaces/necklace6.jpeg" 
              alt="Artisan sculpting fine metal bands" 
              loading="lazy"
            />
          </div>

          {/* Story Text content */}
          <div className="story-content">
            <span className="story-subtitle">Legacy of Elegance</span>
            <h3 className="story-heading">Where Tradition Inspires Artistry</h3>
            <p className="story-desc">
              Founded in 1994, shreejewelstudio began as a modest workspace in Ahmedabad, Opp. Jivraj Mehta Hospital. With over three decades of experience, we have been a trusted destination for quality customized, bridal, silver, antique, and collectibles jewelry, serving customers with trust and quality for over 30 years.
            </p>
            <p className="story-desc">
              Over the last three decades, our boutique has grown into a trusted name for luxury jewelry. Every diamond set, gold bracelet, and bespoke ring is designed and created in-house by our master karigars. We believe jewelry is more than a decorative accessory—it represents a personal milestone, a precious memory, and a timeless heirloom.
            </p>
          </div>

        </div>
      </section>
      {/* ========================================
         SECTION 2: COMPANY STORY END
      ======================================== */}

      {/* ========================================
         SECTION 3: WHY CHOOSE US
      ======================================== */}
      <section className="why-choose-us-section">
        <div className="why-choose-container">
          
          <SectionTitle 
            title="Why Choose Us"
            shadowText="Why Choose Us"
            subtitle="The Standards of Elegance"
            showDivider={false}
          />

          <div className="why-choose-grid">
            
            {/* 1. Certified Authenticity */}
            <div className="why-choose-card">
              <div className="why-choose-icon">
                <i className="fas fa-certificate"></i>
              </div>
              <h4 className="why-choose-title">Certified Purity</h4>
              <p className="why-choose-desc">
                We guarantee 100% hallmarked gold and globally certified diamonds, verified by independent gemological laboratories.
              </p>
            </div>

            {/* 2. Generation of karigars */}
            <div className="why-choose-card">
              <div className="why-choose-icon">
                <i className="fas fa-hammer"></i>
              </div>
              <h4 className="why-choose-title">Master karigars</h4>
              <p className="why-choose-desc">
                Our pieces are handcrafted by generational karigars who refine each cut and polish with meticulous, unmatched care.
              </p>
            </div>

            {/* 3. Lifetime Guarantee */}
            <div className="why-choose-card">
              <div className="why-choose-icon">
                <i className="fas fa-heart"></i>
              </div>
              <h4 className="why-choose-title">Lifetime Value</h4>
              <p className="why-choose-desc">
                We protect your investment with lifetime buyback guarantees, direct exchanges, and free cleaning services.
              </p>
            </div>

          </div>
        </div>
      </section>
      {/* ========================================
         SECTION 3: WHY CHOOSE US END
      ======================================== */}

      {/* ========================================
         SECTION 4: VISION & MISSION
      ======================================== */}
      <section className="vision-mission-section">
        <div className="vm-container">
          
          <SectionTitle 
            title="Our Principles"
            shadowText="Our Principles"
            subtitle="Guiding shreejewelstudio"
            showDivider={false}
          />

          <div className="vm-grid">
            
            {/* Vision Card */}
            <div className="vm-card">
              <div className="vm-card-inner">
                <div className="vm-icon">
                  <i className="fas fa-eye"></i>
                </div>
                <h4 className="vm-heading">Our Vision</h4>
                <p className="vm-desc">
                  To be globally recognized as a standard of authentic Indian jewelry, keeping heritage handcrafting methods alive in the modern digital age while delivering unmatched visual quality.
                </p>
              </div>
            </div>

            {/* Mission Card */}
            <div className="vm-card">
              <div className="vm-card-inner">
                <div className="vm-icon">
                  <i className="fas fa-bullseye"></i>
                </div>
                <h4 className="vm-heading">Our Mission</h4>
                <p className="vm-desc">
                  To provide our clients with beautiful, handcrafted jewelry made with ethical gold sourcing, clear diamonds, and top-tier karigari, ensuring transparent transactions and lifetime value.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>
      {/* ========================================
         SECTION 4: VISION & MISSION END
      ======================================== */}

    </div>
  );
};
/* ========================================
   ABOUT PAGE END
======================================== */

export default About;
