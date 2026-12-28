import React from "react";
import { useParams, Link } from "react-router-dom";
import SectionTitle from "../../../components/SectionTitle/SectionTitle";
import Button from "../../../components/Button/Button";
import "../InnerPages.css";

// Category items database
const CATEGORIES_DB = {
  bangles: {
    title: "Elegant Bangles & Kadas",
    bannerImg: "/assets/main-images/bangles/bangle1.jpeg",
    desc: "Exquisite 22K yellow gold bangles, antique karas, and contemporary diamond cuffs designed to showcase generational craftsmanship.",
    products: [
      { id: 1, name: "Classic 22K Gold Bangle Set", price: "$3,200", image: "/assets/main-images/bangles/bangle1.jpeg" },
      { id: 2, name: "Royal Antique Gold Kara", price: "$4,100", image: "/assets/main-images/bangles/bangle2.jpeg" },
      { id: 3, name: "Modern Minimalist Gold Kada", price: "$2,500", image: "/assets/main-images/bangles/bangle3.jpeg" },
      { id: 4, name: "Filigree Bridal Bangles", price: "$5,200", image: "/assets/main-images/bangles/bangle4.jpeg" },
      { id: 5, name: "Embossed Gold Floral Kada", price: "$3,800", image: "/assets/main-images/bangles/bangle5.jpeg" },
      { id: 6, name: "Elysian Diamond Gold Cuffs", price: "$7,500", image: "/assets/main-images/bangles/bangle6.jpeg" },
      { id: 7, name: "Ornate Temple Gold Kada", price: "$4,600", image: "/assets/main-images/bangles/bangle7.jpeg" },
      { id: 8, name: "Varanasi Heritage Bangles", price: "$6,100", image: "/assets/main-images/bangles/bangle8.jpeg" }
    ],
    showcase: [
      "/assets/main-images/bangles/bangle5.jpeg",
      "/assets/main-images/bangles/bangle6.jpeg",
      "/assets/main-images/bangles/bangle7.jpeg",
      "/assets/main-images/bangles/bangle8.jpeg"
    ]
  },
  earrings: {
    title: "Elegant Earrings",
    bannerImg: "/assets/main-images/earrings/earring1.jpeg",
    desc: "Stunning gold jhumkas, diamond studs, and gemstone drop earrings designed to reflect light and capture attention.",
    products: [
      { id: 9, name: "Maharani Gold Jhumkas", price: "$3,200", image: "/assets/main-images/earrings/earring1.jpeg" },
      { id: 10, name: "Ornate Emerald Drop Earrings", price: "$5,400", image: "/assets/main-images/earrings/earring2.jpeg" },
      { id: 11, name: "Classic Diamond Studs", price: "$2,800", image: "/assets/main-images/earrings/earring3.jpeg" },
      { id: 12, name: "Royal Gold Drop Earrings", price: "$1,950", image: "/assets/main-images/earrings/earring4.jpeg" },
      { id: 13, name: "Antique Gold Jhumka Hoops", price: "$3,400", image: "/assets/main-images/earrings/earring5.jpeg" },
      { id: 14, name: "Diamond Floral Drop Earrings", price: "$6,200", image: "/assets/main-images/earrings/earring6.jpeg" },
      { id: 15, name: "Contemporary Gold Threaders", price: "$1,500", image: "/assets/main-images/earrings/earring7.jpeg" },
      { id: 16, name: "Pearl Drop Gold Chandeliers", price: "$3,900", image: "/assets/main-images/earrings/earring8.jpeg" }
    ],
    showcase: [
      "/assets/main-images/earrings/earring5.jpeg",
      "/assets/main-images/earrings/earring6.jpeg",
      "/assets/main-images/earrings/earring7.jpeg",
      "/assets/main-images/earrings/earring8.jpeg"
    ]
  },
  necklaces: {
    title: "Fine Necklaces",
    bannerImg: "/assets/main-images/necklaces/necklace1.jpeg",
    desc: "From delicate gold chains to stunning gemstone pendants, explore neckwear designed for everyday luxury and statement occasions.",
    products: [
      { id: 17, name: "Royal Peacock Bridal Necklace", price: "$12,800", image: "/assets/main-images/necklaces/necklace1.jpeg" },
      { id: 18, name: "Golden Dewdrop Pendant Necklace", price: "$2,400", image: "/assets/main-images/necklaces/necklace2.jpeg" },
      { id: 19, name: "Classic Gold Collar Necklace", price: "$8,500", image: "/assets/main-images/necklaces/necklace3.jpeg" },
      { id: 20, name: "Diamond Solitaire Pendant", price: "$4,900", image: "/assets/main-images/necklaces/necklace4.jpeg" },
      { id: 21, name: "Temple Heritage Gold Choker", price: "$9,200", image: "/assets/main-images/necklaces/necklace5.jpeg" },
      { id: 22, name: "Emerald Bead Gold Necklace", price: "$7,600", image: "/assets/main-images/necklaces/necklace6.jpeg" },
      { id: 23, name: "Modern Gold Y-Lariat Chain", price: "$3,100", image: "/assets/main-images/necklaces/necklace7.jpeg" },
      { id: 24, name: "Vintage Filigree Gold Choker", price: "$10,500", image: "/assets/main-images/necklaces/necklace8.jpeg" }
    ],
    showcase: [
      "/assets/main-images/necklaces/necklace5.jpeg",
      "/assets/main-images/necklaces/necklace6.jpeg",
      "/assets/main-images/necklaces/necklace7.jpeg",
      "/assets/main-images/necklaces/necklace8.jpeg"
    ]
  },
  "necklace-sets": {
    title: "Majestic Necklace Sets",
    bannerImg: "/assets/main-images/necklace-sets/necklace-set1.jpeg",
    desc: "Grand bridal necklace sets and matching earrings, meticulously coordinated to create a complete vision of opulence.",
    products: [
      { id: 25, name: "Diamond Floral Necklace Set", price: "$18,500", image: "/assets/main-images/necklace-sets/necklace-set1.jpeg" },
      { id: 26, name: "Classic Gold Choker Set", price: "$12,500", image: "/assets/main-images/necklace-sets/necklace-set2.jpeg" },
      { id: 27, name: "Imperial Ruby Bridal Set", price: "$22,000", image: "/assets/main-images/necklace-sets/necklace-set3.jpeg" },
      { id: 28, name: "Polki Antique Heritage Set", price: "$16,500", image: "/assets/main-images/necklace-sets/necklace-set4.jpeg" },
      { id: 29, name: "Modern Diamond Chevron Set", price: "$19,800", image: "/assets/main-images/necklace-sets/necklace-set5.jpeg" },
      { id: 30, name: "Antique Guttapusalu Gold Set", price: "$14,200", image: "/assets/main-images/necklace-sets/necklace-set6.jpeg" },
      { id: 31, name: "Emerald Royal Majestic Set", price: "$24,500", image: "/assets/main-images/necklace-sets/necklace-set7.jpeg" },
      { id: 32, name: "Gold Filigree Bridal Set", price: "$15,900", image: "/assets/main-images/necklace-sets/necklace-set8.jpeg" }
    ],
    showcase: [
      "/assets/main-images/necklace-sets/necklace-set5.jpeg",
      "/assets/main-images/necklace-sets/necklace-set6.jpeg",
      "/assets/main-images/necklace-sets/necklace-set7.jpeg",
      "/assets/main-images/necklace-sets/necklace-set8.jpeg"
    ]
  }
};

const CategoryDetails = () => {
  const { categoryId = "bangles" } = useParams();
  
  // Resolve category key including necklacesets legacy fallback
  const resolvedId = categoryId.toLowerCase() === "necklacesets" ? "necklace-sets" : categoryId.toLowerCase();
  const data = CATEGORIES_DB[resolvedId] || CATEGORIES_DB.bangles;

  return (
    <div className="category-details-page">
      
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
          subtitle="Explore Boutique Categories"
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
            <span className="details-category">Category Focus</span>
            <h3 className="details-title" style={{ fontSize: "2rem", marginTop: "10px", marginBottom: "15px" }}>
              Explore Our {data.title}
            </h3>
            <p className="details-desc">{data.desc}</p>
          </div>

          <div className="jewelry-cards-grid">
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
                        Premium handcrafted detailing, starting at {p.price}.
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
            title="Design Inspirations"
            shadowText="Design Inspirations"
            subtitle="Close-Up Artistry Highlights"
            showDivider={false}
          />

          <div className="showcase-gallery-grid">
            {data.showcase.map((imgUrl, idx) => (
              <div key={idx} className="showcase-gallery-card">
                <img src={imgUrl} alt={`Inspiration ${idx + 1}`} loading="lazy" />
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
            title="Bespoke Design Requests"
            shadowText="Bespoke Design Requests"
            subtitle="Tailored Spec Sheets"
            showDivider={false}
          />
          <p className="cta-description">
            Looking for something fully customized? Speak with our master designer to sketch your dream {data.title.toLowerCase()}.
          </p>
          <Link to="/contact">
            <Button text="Inquire Bespoke" icon="✨" />
          </Link>
        </div>
      </section>
      {/* ========================================
         SECTION 4: CTA SECTION END
      ======================================== */}

    </div>
  );
};

export default CategoryDetails;
