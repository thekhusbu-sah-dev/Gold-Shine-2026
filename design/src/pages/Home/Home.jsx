import React, { useEffect, useState, useRef } from "react";
import { Link } from "react-router-dom";
import Banner from "../../components/Banner/Banner";
import Button from "../../components/Button/Button";
import SectionTitle from "../../components/SectionTitle/SectionTitle";
import Gallery from "../../components/Gallery/Gallery";
import "./Home.css";

const Home = () => {

  // Cards visibility states for IntersectionObservers
  const [visibleJewelry, setVisibleJewelry] = useState({});
  const [visibleTrust, setVisibleTrust] = useState({});
  const [visibleStory, setVisibleStory] = useState({});

  // Refs for scroll elements
  const jewelrySectionRef = useRef(null);
  const trustSectionRef = useRef(null);
  const craftSectionRef = useRef(null);

  // ── Intersection Observer Reveals ──
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: "0px 0px -40px 0px",
      threshold: 0.15,
    };

    // Jewelry Cards Observer
    const jewelryObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const index = entry.target.getAttribute("data-index");
          setVisibleJewelry((prev) => ({ ...prev, [index]: true }));
          jewelryObserver.unobserve(entry.target);
        }
      });
    }, observerOptions);

    const cards = jewelrySectionRef.current?.querySelectorAll(".jewelry-card");
    cards?.forEach((card) => jewelryObserver.observe(card));

    // Trust Items Observer
    const trustObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const index = entry.target.getAttribute("data-index");
          setVisibleTrust((prev) => ({ ...prev, [index]: true }));
          trustObserver.unobserve(entry.target);
        }
      });
    }, { ...observerOptions, threshold: 0.12 });

    const trustItems = trustSectionRef.current?.querySelectorAll(".trust-item");
    trustItems?.forEach((item) => trustObserver.observe(item));

    // Craftsmanship Story Blocks Observer
    const craftObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const index = entry.target.getAttribute("data-index");
          setVisibleStory((prev) => ({ ...prev, [index]: true }));
          craftObserver.unobserve(entry.target);
        }
      });
    }, { ...observerOptions, threshold: 0.1 });

    const blocks = craftSectionRef.current?.querySelectorAll(".craft-story-block");
    blocks?.forEach((block) => craftObserver.observe(block));

    return () => {
      jewelryObserver.disconnect();
      trustObserver.disconnect();
      craftObserver.disconnect();
    };
  }, []);



  return (
    <div className="homepage-wrapper">
      {/* =========================
          HERO BANNER SECTION START
      ========================= */}
      <Banner />
      {/* =========================
          HERO BANNER SECTION END
      ========================= */}

      {/* =========================
          JEWELRY COLLECTIONS SECTION START
      ========================= */}
      <section className="jewelry-section" id="jewelry-collections" ref={jewelrySectionRef}>
        <div className="jewelry-container">
          
          <div className="jewelry-header">
            <SectionTitle 
              title="Timeless Jewelry Collections"
              shadowText="Timeless Jewelry Collections"
              showDivider={false}
            />
            <p className="jewelry-description">
              Elegant jewelry collections crafted with exceptional artistry, premium materials, and timeless beauty for
              modern sophistication.
            </p>
            <Button text="Explore Collections" icon="✨" className="jewelry-cta" to="/collection" />
          </div>

          <div className="jewelry-cards-grid">
            
            {/* Card 1: Diamond Collection */}
            <div 
              className={`jewelry-card ${visibleJewelry[0] ? "jewelry-visible" : ""}`} 
              data-index="0"
              style={{ transitionDelay: "0.05s" }}
            >
              <div className="jewelry-card-border-wrap">
                <div className="jewelry-card-content">
                  <div className="jewelry-card-image">
                    <img
                      src="/assets/main-images/necklace-sets/necklace-set1.jpeg"
                      alt="Diamond Collection"
                      loading="lazy"
                    />
                    <div className="jewelry-image-overlay"></div>
                  </div>
                  <div className="jewelry-card-body">
                    <div className="jewelry-card-icon">
                      <i className="fas fa-gem"></i>
                    </div>
                    <h3 className="jewelry-card-title">Diamond Collection</h3>
                    <p className="jewelry-card-description">
                      Exquisite diamonds crafted for timeless elegance and brilliance.
                    </p>
                    <Button text="View Collection" icon="✨" className="jewelry-card-cta" to="/collection/diamond" />
                  </div>
                </div>
              </div>
            </div>

            {/* Card 2: Gold Collection */}
            <div 
              className={`jewelry-card ${visibleJewelry[1] ? "jewelry-visible" : ""}`} 
              data-index="1"
              style={{ transitionDelay: "0.15s" }}
            >
              <div className="jewelry-card-border-wrap">
                <div className="jewelry-card-content">
                  <div className="jewelry-card-image">
                    <img
                      src="/assets/main-images/bangles/bangle1.jpeg"
                      alt="Gold Collection"
                      loading="lazy"
                    />
                    <div className="jewelry-image-overlay"></div>
                  </div>
                  <div className="jewelry-card-body">
                    <div className="jewelry-card-icon">
                      <i className="fas fa-crown"></i>
                    </div>
                    <h3 className="jewelry-card-title">Gold Collection</h3>
                    <p className="jewelry-card-description">
                      Luxurious 22K gold pieces that embody opulence and prestige.
                    </p>
                    <Button text="View Collection" icon="✨" className="jewelry-card-cta" to="/collection/gold" />
                  </div>
                </div>
              </div>
            </div>

            {/* Card 3: Bridal Collection */}
            <div 
              className={`jewelry-card ${visibleJewelry[2] ? "jewelry-visible" : ""}`} 
              data-index="2"
              style={{ transitionDelay: "0.25s" }}
            >
              <div className="jewelry-card-border-wrap">
                <div className="jewelry-card-content">
                  <div className="jewelry-card-image">
                    <img
                      src="/assets/main-images/necklaces/necklace1.jpeg"
                      alt="Bridal Collection"
                      loading="lazy"
                    />
                    <div className="jewelry-image-overlay"></div>
                  </div>
                  <div className="jewelry-card-body">
                    <div className="jewelry-card-icon">
                      <i className="fas fa-heart"></i>
                    </div>
                    <h3 className="jewelry-card-title">Bridal Collection</h3>
                    <p className="jewelry-card-description">
                      Romantic designs for life's most unforgettable celebration.
                    </p>
                    <Button text="View Collection" icon="✨" className="jewelry-card-cta" to="/collection/bridal" />
                  </div>
                </div>
              </div>
            </div>

            {/* Card 4: Luxury Bangles */}
            <div 
              className={`jewelry-card ${visibleJewelry[3] ? "jewelry-visible" : ""}`} 
              data-index="3"
              style={{ transitionDelay: "0.35s" }}
            >
              <div className="jewelry-card-border-wrap">
                <div className="jewelry-card-content">
                  <div className="jewelry-card-image">
                    <img
                      src="/assets/main-images/bangles/bangle2.jpeg"
                      alt="Luxury Bangles"
                      loading="lazy"
                    />
                    <div className="jewelry-image-overlay"></div>
                  </div>
                  <div className="jewelry-card-body">
                    <div className="jewelry-card-icon">
                      <i className="fas fa-circle"></i>
                    </div>
                    <h3 className="jewelry-card-title">Luxury Bangles</h3>
                    <p className="jewelry-card-description">
                      Statement bangles crafted to captivate and inspire.
                    </p>
                    <Button text="View Collection" icon="✨" className="jewelry-card-cta" to="/collection/bangles" />
                  </div>
                </div>
              </div>
            </div>

            {/* Card 5: Exclusive Earrings */}
            <div 
              className={`jewelry-card ${visibleJewelry[4] ? "jewelry-visible" : ""}`} 
              data-index="4"
              style={{ transitionDelay: "0.45s" }}
            >
              <div className="jewelry-card-border-wrap">
                <div className="jewelry-card-content">
                  <div className="jewelry-card-image">
                    <img
                      src="/assets/main-images/earrings/earring1.jpeg"
                      alt="Exclusive Earrings"
                      loading="lazy"
                    />
                    <div className="jewelry-image-overlay"></div>
                  </div>
                  <div className="jewelry-card-body">
                    <div className="jewelry-card-icon">
                      <i className="fas fa-star"></i>
                    </div>
                    <h3 className="jewelry-card-title">Exclusive Earrings</h3>
                    <p className="jewelry-card-description">
                      Premium jhumkas and emerald drops selected for extraordinary beauty.
                    </p>
                    <Button text="View Collection" icon="✨" className="jewelry-card-cta" to="/collection/earrings" />
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
      {/* =========================
          JEWELRY COLLECTIONS SECTION END
      ========================= */}

      {/* =========================
          TRUST & AUTHENTICITY SECTION START
      ========================= */}
      <section className="trust-section" id="trust-section" ref={trustSectionRef}>
        <div className="trust-container">
          
          <div className="trust-header">
            <SectionTitle 
              title="Trust & Authenticity"
              shadowText="Trust & Authenticity"
              subtitle="Certified · Guaranteed · Protected"
              showDivider={false}
            />
            <p className="trust-description">
              Every piece is hallmarked, tested, and insured. Our commitment to
              purity and transparency is your guarantee of enduring value.
            </p>
            <Button text="Explore Our Promise" icon="✨" className="trust-cta" to="/about" />
          </div>

          <div className="trust-badges">
            
            {/* 1. BIS Hallmark */}
            <div 
              className={`trust-item ${visibleTrust[0] ? "trust-visible" : ""}`} 
              data-index="0"
              style={{ transitionDelay: "0s" }}
            >
              <div className="trust-seal">
                <span className="trust-icon"><i className="fas fa-certificate"></i></span>
              </div>
              <h3 className="trust-item-title">BIS Hallmark Certified</h3>
              <p className="trust-item-desc">Authenticated purity & quality assurance</p>
            </div>

            {/* 2. Guaranteed Purity */}
            <div 
              className={`trust-item ${visibleTrust[1] ? "trust-visible" : ""}`} 
              data-index="1"
              style={{ transitionDelay: "0.1s" }}
            >
              <div className="trust-seal">
                <span className="trust-icon"><i className="fas fa-gem"></i></span>
              </div>
              <h3 className="trust-item-title">Guaranteed 22K / 18K Purity</h3>
              <p className="trust-item-desc">Precision-tested gold composition</p>
            </div>

            {/* 3. Lab Tested */}
            <div 
              className={`trust-item ${visibleTrust[2] ? "trust-visible" : ""}`} 
              data-index="2"
              style={{ transitionDelay: "0.2s" }}
            >
              <div className="trust-seal">
                <span className="trust-icon"><i className="fas fa-flask"></i></span>
              </div>
              <h3 className="trust-item-title">Lab Tested & Verified</h3>
              <p className="trust-item-desc">Independent gemological certification</p>
            </div>

            {/* 4. Secure Payment */}
            <div 
              className={`trust-item ${visibleTrust[3] ? "trust-visible" : ""}`} 
              data-index="3"
              style={{ transitionDelay: "0.3s" }}
            >
              <div className="trust-seal">
                <span className="trust-icon"><i className="fas fa-lock"></i></span>
              </div>
              <h3 className="trust-item-title">SSL Encrypted Payment</h3>
              <p className="trust-item-desc">Bank-grade secure checkout</p>
            </div>

            {/* 5. Lifetime Exchange */}
            <div 
              className={`trust-item ${visibleTrust[4] ? "trust-visible" : ""}`} 
              data-index="4"
              style={{ transitionDelay: "0.4s" }}
            >
              <div className="trust-seal">
                <span className="trust-icon"><i className="fas fa-sync-alt"></i></span>
              </div>
              <h3 className="trust-item-title">Lifetime Exchange / Buyback</h3>
              <p className="trust-item-desc">Full value protection & flexibility</p>
            </div>

            {/* 6. Insured Delivery */}
            <div 
              className={`trust-item ${visibleTrust[5] ? "trust-visible" : ""}`} 
              data-index="5"
              style={{ transitionDelay: "0.5s" }}
            >
              <div className="trust-seal">
                <span className="trust-icon"><i className="fas fa-shield-alt"></i></span>
              </div>
              <h3 className="trust-item-title">Fully Insured Delivery</h3>
              <p className="trust-item-desc">Secure shipping with global coverage</p>
            </div>

          </div>
        </div>
      </section>
      {/* =========================
          TRUST & AUTHENTICITY SECTION END
      ========================= */}

      {/* =========================
          CRAFTSMANSHIP SECTION START
      ========================= */}
      <section className="craftsmanship-section" id="craftsmanship" ref={craftSectionRef}>
        <div className="craft-container">
          
          <div className="craft-header">
            <SectionTitle 
              title="Craftsmanship"
              shadowText="Craftsmanship"
              subtitle="Behind the Brand"
              showDivider={false}
            />
            <p className="craft-description">
              Every piece begins long before it becomes jewellery. It starts in the quiet hands of our
              master karigars — artisans who have spent decades refining a craft that cannot be automated,
              rushed, or replicated.
            </p>
          </div>

          <div className="craft-grid">
            {/* Left Column: Text */}
            <div className="craft-text">
              <p className="craft-intro">
                <strong>This is not mass production.</strong> This is <strong>disciplined artistry</strong> — where every cut, every polish is guided by experience, not machines.
              </p>
              
              <div className="craft-divider"></div>

              <div className="craft-story-blocks">
                
                <div 
                  className="craft-story-block" 
                  data-index="0"
                  style={{
                    opacity: visibleStory[0] ? 1 : 0,
                    transform: visibleStory[0] ? "translateX(0)" : "translateX(-20px)",
                    transition: "opacity 0.7s ease, transform 0.7s ease",
                    transitionDelay: "0ms"
                  }}
                >
                  <div className="craft-block-icon">
                    <i className="fas fa-hands"></i>
                  </div>
                  <div className="craft-block-text">
                    <h4>The Art of the Karigars</h4>
                    <p>Generational knowledge where every cut, every polish is guided by experience — not machines.</p>
                  </div>
                </div>

                <div 
                  className="craft-story-block" 
                  data-index="1"
                  style={{
                    opacity: visibleStory[1] ? 1 : 0,
                    transform: visibleStory[1] ? "translateX(0)" : "translateX(-20px)",
                    transition: "opacity 0.7s ease, transform 0.7s ease",
                    transitionDelay: "120ms"
                  }}
                >
                  <div className="craft-block-icon">
                    <i className="fas fa-gem"></i>
                  </div>
                  <div className="craft-block-text">
                    <h4>The Making Process</h4>
                    <p>From raw gold refinement → precision molding → hand detailing → stone setting → final polish.</p>
                  </div>
                </div>

                <div 
                  className="craft-story-block" 
                  data-index="2"
                  style={{
                    opacity: visibleStory[2] ? 1 : 0,
                    transform: visibleStory[2] ? "translateX(0)" : "translateX(-20px)",
                    transition: "opacity 0.7s ease, transform 0.7s ease",
                    transitionDelay: "240ms"
                  }}
                >
                  <div className="craft-block-icon">
                    <i className="fas fa-feather"></i>
                  </div>
                  <div className="craft-block-text">
                    <h4>Handcrafted With Intention</h4>
                    <p>Every texture, every engraving — deliberately shaped by hand. Subtle imperfections that make each piece one-of-one.</p>
                  </div>
                </div>

              </div>
            </div>

            {/* Right Column: Visuals */}
            <div className="craft-visual">
              <div className="craft-visual-main">
                <img
                  src="/assets/main-images/necklaces/necklace7.jpeg"
                  alt="Master artisan crafting jewelry with precision tools"
                  loading="lazy"
                />
                <div className="craft-overlay"></div>
                <div className="craft-quote">
                  “Luxury is not uniform. It is personal.”
                  <span>— Inside our studio of silence, focus, and craftsmanship</span>
                </div>
              </div>

              <div className="craft-visual-grid">
                <div className="craft-grid-item">
                  <img
                    src="/assets/main-images/earrings/earring5.jpeg"
                    alt="Gold detailing and polishing"
                    loading="lazy"
                  />
                  <div className="grid-overlay"></div>
                  <div className="grid-label">Gold Detailing · Polishing</div>
                </div>
                
                <div className="craft-grid-item">
                  <img
                    src="/assets/main-images/bangles/bangle5.jpeg"
                    alt="Stone setting and precision work"
                    loading="lazy"
                  />
                  <div className="grid-overlay"></div>
                  <div className="grid-label">Stone Setting · Precision</div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
      {/* =========================
          CRAFTSMANSHIP SECTION END
      ========================= */}

      {/* =========================
          GALLERY SECTION START
      ========================= */}
      <Gallery />
      {/* =========================
          GALLERY SECTION END
      ========================= */}

      {/* =========================
          CTA SECTION START
      ========================= */}
      <section className="cta-section" id="cta-section">
        <div className="cta-container">
          <SectionTitle 
            title="Your Masterpiece Awaits"
            shadowText="Your Masterpiece Awaits"
            subtitle="Exclusive · Limited"
            showDivider={false}
          />
          <p className="cta-description">
            Book a private consultation with our master artisans.<br />
            Every piece, crafted to your vision.
          </p>
          
          <Button text="Book Private Appointment" icon="✨" className="cta-btn-wrapper" to="/contact" />
          
          <p className="cta-secondary-link">
            or <Link to="/contact">Request a Custom Design</Link>
          </p>
        </div>
      </section>
      {/* =========================
          CTA SECTION END
      ========================= */}
    </div>
  );
};

export default Home;
