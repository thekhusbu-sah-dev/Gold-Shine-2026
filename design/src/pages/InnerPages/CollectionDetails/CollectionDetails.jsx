import React from "react";
import { useParams, Link } from "react-router-dom";
import SectionTitle from "../../../components/SectionTitle/SectionTitle";
import Button from "../../../components/Button/Button";
import "../InnerPages.css";

// Collections details mock database
const COLLECTIONS_DB = {
  diamond: {
    title: "Diamond Collection",
    subtitle: "Timeless Sparkle & Perfection",
    bannerImg: "/assets/main-images/necklace-sets/necklace-set1.jpeg",
    desc: "Our Diamond Collection represents the highest standards of luxury, presenting hand-cut solitaires, floral bracelets, and premium matching choker sets designed to illuminate every room.",
    products: [
      { id: 25, name: "Diamond Floral Necklace Set", price: "$18,500", image: "/assets/main-images/necklace-sets/necklace-set1.jpeg" },
      { id: 29, name: "Modern Diamond Chevron Set", price: "$19,800", image: "/assets/main-images/necklace-sets/necklace-set5.jpeg" }
    ],
    showcase: [
      "/assets/main-images/necklace-sets/necklace-set1.jpeg",
      "/assets/main-images/necklace-sets/necklace-set2.jpeg",
      "/assets/main-images/necklace-sets/necklace-set3.jpeg",
      "/assets/main-images/necklace-sets/necklace-set4.jpeg"
    ]
  },
  gold: {
    title: "Gold Collection",
    subtitle: "Opulent Generational Legacy",
    bannerImg: "/assets/main-images/bangles/bangle1.jpeg",
    desc: "Exhibiting traditional carvings, gold filigree wirework, and heritage temple aesthetics, our 22K/18K Gold Collection showcases statement ornaments carrying rich culture.",
    products: [
      { id: 1, name: "Classic 22K Gold Bangle Set", price: "$3,200", image: "/assets/main-images/bangles/bangle1.jpeg" },
      { id: 9, name: "Maharani Gold Jhumkas", price: "$3,200", image: "/assets/main-images/earrings/earring1.jpeg" }
    ],
    showcase: [
      "/assets/main-images/bangles/bangle1.jpeg",
      "/assets/main-images/bangles/bangle2.jpeg",
      "/assets/main-images/bangles/bangle3.jpeg",
      "/assets/main-images/bangles/bangle4.jpeg"
    ]
  },
  bridal: {
    title: "Bridal Collection",
    subtitle: "Ethereal Grandeur for Your Special Day",
    bannerImg: "/assets/main-images/necklaces/necklace1.jpeg",
    desc: "Designed for the modern bride who treasures heritage, our Bridal Collection features heavy chokers, layered necklaces, and matching earrings crafted to make you shine on your most memorable day.",
    products: [
      { id: 17, name: "Royal Peacock Bridal Necklace", price: "$12,800", image: "/assets/main-images/necklaces/necklace1.jpeg" },
      { id: 27, name: "Imperial Ruby Bridal Set", price: "$22,000", image: "/assets/main-images/necklace-sets/necklace-set3.jpeg" }
    ],
    showcase: [
      "/assets/main-images/necklaces/necklace1.jpeg",
      "/assets/main-images/necklaces/necklace2.jpeg",
      "/assets/main-images/necklace-sets/necklace-set3.jpeg",
      "/assets/main-images/necklace-sets/necklace-set4.jpeg"
    ]
  },
  bangles: {
    title: "Luxury Bangles Collection",
    subtitle: "Artistry on Your Wrists",
    bannerImg: "/assets/main-images/bangles/bangle2.jpeg",
    desc: "Discover our curated luxury bangles and kadas. From traditional temple work in antique gold to sleek modern cuffs set with diamonds, these pieces represent the pinnacle of wrist wear artistry.",
    products: [
      { id: 1, name: "Classic 22K Gold Bangle Set", price: "$3,200", image: "/assets/main-images/bangles/bangle1.jpeg" },
      { id: 2, name: "Royal Antique Gold Kara", price: "$4,100", image: "/assets/main-images/bangles/bangle2.jpeg" },
      { id: 6, name: "Elysian Diamond Gold Cuffs", price: "$7,500", image: "/assets/main-images/bangles/bangle6.jpeg" }
    ],
    showcase: [
      "/assets/main-images/bangles/bangle2.jpeg",
      "/assets/main-images/bangles/bangle5.jpeg",
      "/assets/main-images/bangles/bangle6.jpeg",
      "/assets/main-images/bangles/bangle7.jpeg"
    ]
  },
  earrings: {
    title: "Exclusive Earrings Collection",
    subtitle: "Masterpieces of Grace & Beauty",
    bannerImg: "/assets/main-images/earrings/earring1.jpeg",
    desc: "Elevate your ensemble with our exclusive earrings collection. Showcasing intricate filigree work, brilliant diamond studs, and stunning emerald drops, these designs are curated for unmatched elegance.",
    products: [
      { id: 9, name: "Maharani Gold Jhumkas", price: "$3,200", image: "/assets/main-images/earrings/earring1.jpeg" },
      { id: 10, name: "Ornate Emerald Drop Earrings", price: "$5,400", image: "/assets/main-images/earrings/earring2.jpeg" }
    ],
    showcase: [
      "/assets/main-images/earrings/earring1.jpeg",
      "/assets/main-images/earrings/earring2.jpeg",
      "/assets/main-images/earrings/earring3.jpeg",
      "/assets/main-images/earrings/earring4.jpeg"
    ]
  }
};

const CollectionDetails = () => {
  const { collectionId = "diamond" } = useParams();
  
  // Resolve data or fallback to diamond
  const data = COLLECTIONS_DB[collectionId.toLowerCase()] || COLLECTIONS_DB.diamond;

  return (
    <div className="collection-details-page">
      
      {/* ========================================
         SECTION 1: INNER BANNER
      ======================================== */}
      <section 
        className="inner-banner"
        style={{
          background: `linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.85)), url("${data.bannerImg}")`,
          backgroundSize: "cover",
          backgroundPosition: "center"
        }}
      >
        <div className="inner-banner-glow"></div>
        <SectionTitle 
          title={data.title}
          shadowText={data.title}
          subtitle={data.subtitle}
          showDivider={true}
          titleClassName="inner-banner-title"
        />
      </section>
      {/* ========================================
         SECTION 1: INNER BANNER END
      ======================================== */}

      {/* ========================================
         SECTION 2: CONTENT SECTION
      ======================================== */}
      <section className="details-section">
        <div className="details-container">
          
          <div style={{ marginBottom: "60px", maxWidth: "800px" }}>
            <span className="details-category">Collection Story</span>
            <h3 className="details-title" style={{ fontSize: "2rem", marginTop: "10px", marginBottom: "15px" }}>
              The Essence of {data.title}
            </h3>
            <p className="details-desc">{data.desc}</p>
          </div>

          <SectionTitle 
            title="Featured Ornaments"
            shadowText="Featured Ornaments"
            showDivider={false}
          />

          <div className="jewelry-cards-grid" style={{ marginTop: "40px" }}>
            {data.products.map((p, idx) => (
              <div 
                key={p.id} 
                className="jewelry-card jewelry-visible"
                style={{ transitionDelay: `${idx * 0.08}s` }}
              >
                <div className="jewelry-card-border-wrap">
                  <div className="jewelry-card-content">
                    <div className="jewelry-card-image">
                      <img src={p.image} alt={p.name} loading="lazy" />
                      <div className="jewelry-image-overlay"></div>
                    </div>
                    <div className="jewelry-card-body">
                      <div className="jewelry-card-icon">
                        <i className="fas fa-gem"></i>
                      </div>
                      <h3 className="jewelry-card-title">{p.name}</h3>
                      <p className="jewelry-card-description">
                        Premium handcrafted details, starting at {p.price}.
                      </p>
                      <Link to={`/product/${p.id}`} style={{ textDecoration: "none" }}>
                        <Button text="View Product" icon="✨" className="jewelry-card-cta" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>
      {/* ========================================
         SECTION 2: CONTENT SECTION END
      ======================================== */}

      {/* ========================================
         SECTION 3: GALLERY / SHOWCASE
      ======================================== */}
      <section className="showcase-gallery-section">
        <div className="details-container">
          <SectionTitle 
            title="Design Showcase"
            shadowText="Design Showcase"
            subtitle="Close-Up Artistry Highlights"
            showDivider={false}
          />

          <div className="showcase-gallery-grid">
            {data.showcase.map((url, idx) => (
              <div key={idx} className="showcase-gallery-card">
                <img src={url} alt={`Showcase detail ${idx + 1}`} loading="lazy" />
                <div className="showcase-card-overlay">
                  <h4 className="showcase-card-title">Craft Detail {idx + 1}</h4>
                  <span className="showcase-card-category">{data.title}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* ========================================
         SECTION 3: GALLERY / SHOWCASE END
      ======================================== */}

      {/* ========================================
         SECTION 4: CTA SECTION
      ======================================== */}
      <section className="cta-section">
        <div className="cta-container">
          <SectionTitle 
            title="Consult Our Diamond Experts"
            shadowText="Consult Our Diamond Experts"
            subtitle="Exclusive Private Viewing"
            showDivider={false}
          />
          <p className="cta-description">
            Schedule a virtual video call session or private boutique appointment to inspect the details of {data.title} in person.
          </p>
          <Link to="/contact">
            <Button text="Book Appointment" icon="✨" />
          </Link>
        </div>
      </section>
      {/* ========================================
         SECTION 4: CTA SECTION END
      ======================================== */}

    </div>
  );
};

export default CollectionDetails;
