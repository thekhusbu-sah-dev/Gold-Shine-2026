import React, { useState } from "react";
import { Link } from "react-router-dom";
import SectionTitle from "../../components/SectionTitle/SectionTitle";
import Button from "../../components/Button/Button";
import "./Collection.css";

// Mock products data with pricing
const PRODUCT_DATA = [
  // Bangles (1-8)
  {
    id: 1,
    name: "Classic 22K Gold Bangle Set",
    category: "bangles",
    price: 3200,
    image: "/assets/main-images/bangles/bangle1.jpeg",
    desc: "A stunning set of 22K yellow gold bangles, detailed with traditional hand engravings.",
    icon: "fas fa-crown"
  },
  {
    id: 2,
    name: "Royal Antique Gold Kara",
    category: "bangles",
    price: 4100,
    image: "/assets/main-images/bangles/bangle2.jpeg",
    desc: "Antique finished heavy gold kara featuring intricate filigree work and security clasp.",
    icon: "fas fa-crown"
  },
  {
    id: 3,
    name: "Modern Minimalist Gold Kada",
    category: "bangles",
    price: 2500,
    image: "/assets/main-images/bangles/bangle3.jpeg",
    desc: "Sleek and polished 18K yellow gold kada, perfect for everyday contemporary wear.",
    icon: "fas fa-crown"
  },
  {
    id: 4,
    name: "Filigree Bridal Bangles",
    category: "bangles",
    price: 5200,
    image: "/assets/main-images/bangles/bangle4.jpeg",
    desc: "Ornate wedding bangles showcasing generations-old Indian filigree artwork.",
    icon: "fas fa-crown"
  },
  {
    id: 5,
    name: "Embossed Gold Floral Kada",
    category: "bangles",
    price: 3800,
    image: "/assets/main-images/bangles/bangle5.jpeg",
    desc: "Stunning floral motifs embossed on a solid 22K gold kada band.",
    icon: "fas fa-crown"
  },
  {
    id: 6,
    name: "Elysian Diamond Gold Cuffs",
    category: "bangles",
    price: 7500,
    image: "/assets/main-images/bangles/bangle6.jpeg",
    desc: "Luxury 18K gold cuffs inset with brilliant micro-pave solitaire diamonds.",
    icon: "fas fa-gem"
  },
  {
    id: 7,
    name: "Ornate Temple Gold Kada",
    category: "bangles",
    price: 4600,
    image: "/assets/main-images/bangles/bangle7.jpeg",
    desc: "Heritage temple jewelry design handcrafted in pure gold with matte finish.",
    icon: "fas fa-crown"
  },
  {
    id: 8,
    name: "Varanasi Heritage Bangles",
    category: "bangles",
    price: 6100,
    image: "/assets/main-images/bangles/bangle8.jpeg",
    desc: "Exquisite handcrafted bangles inspired by traditional Varanasi art forms.",
    icon: "fas fa-crown"
  },

  // Earrings (9-16)
  {
    id: 9,
    name: "Maharani Gold Jhumkas",
    category: "earrings",
    price: 3200,
    image: "/assets/main-images/earrings/earring1.jpeg",
    desc: "Traditional chandelier earrings detailing filigree art in pure antique gold.",
    icon: "fas fa-star"
  },
  {
    id: 10,
    name: "Ornate Emerald Drop Earrings",
    category: "earrings",
    price: 5400,
    image: "/assets/main-images/earrings/earring2.jpeg",
    desc: "Stunning drop earrings set with premium emeralds and micro-pave diamonds.",
    icon: "fas fa-star"
  },
  {
    id: 11,
    name: "Classic Diamond Studs",
    category: "earrings",
    price: 2800,
    image: "/assets/main-images/earrings/earring3.jpeg",
    desc: "Elegant 18K white gold studs featuring certified brilliant-cut diamonds.",
    icon: "fas fa-gem"
  },
  {
    id: 12,
    name: "Royal Gold Drop Earrings",
    category: "earrings",
    price: 1950,
    image: "/assets/main-images/earrings/earring4.jpeg",
    desc: "Delicate dewdrop shape earrings handcrafted in polished 22K yellow gold.",
    icon: "fas fa-star"
  },
  {
    id: 13,
    name: "Antique Gold Jhumka Hoops",
    category: "earrings",
    price: 3400,
    image: "/assets/main-images/earrings/earring5.jpeg",
    desc: "A beautiful fusion of traditional jhumkas and modern gold hoop earrings.",
    icon: "fas fa-star"
  },
  {
    id: 14,
    name: "Diamond Floral Drop Earrings",
    category: "earrings",
    price: 6200,
    image: "/assets/main-images/earrings/earring6.jpeg",
    desc: "Sparkling floral cluster drops featuring round and marquise cut diamonds.",
    icon: "fas fa-gem"
  },
  {
    id: 15,
    name: "Contemporary Gold Threaders",
    category: "earrings",
    price: 1500,
    image: "/assets/main-images/earrings/earring7.jpeg",
    desc: "Minimalist threader earrings in 18K gold for a subtle luxury look.",
    icon: "fas fa-star"
  },
  {
    id: 16,
    name: "Pearl Drop Gold Chandeliers",
    category: "earrings",
    price: 3900,
    image: "/assets/main-images/earrings/earring8.jpeg",
    desc: "Ornate chandelier earrings adorned with premium South Sea pearl droplets.",
    icon: "fas fa-star"
  },

  // Necklaces (17-24)
  {
    id: 17,
    name: "Royal Peacock Bridal Necklace",
    category: "necklaces",
    price: 12800,
    image: "/assets/main-images/necklaces/necklace1.jpeg",
    desc: "Intricately detailed heritage necklace studded with diamonds and rubies.",
    icon: "fas fa-gem"
  },
  {
    id: 18,
    name: "Golden Dewdrop Pendant Necklace",
    category: "necklaces",
    price: 2400,
    image: "/assets/main-images/necklaces/necklace2.jpeg",
    desc: "A delicate 18K yellow gold chain featuring a single teardrop diamond pendant.",
    icon: "fas fa-gem"
  },
  {
    id: 19,
    name: "Classic Gold Collar Necklace",
    category: "necklaces",
    price: 8500,
    image: "/assets/main-images/necklaces/necklace3.jpeg",
    desc: "A solid collar necklace in polished 22K gold showing premium flexibility.",
    icon: "fas fa-crown"
  },
  {
    id: 20,
    name: "Diamond Solitaire Pendant",
    category: "necklaces",
    price: 4900,
    image: "/assets/main-images/necklaces/necklace4.jpeg",
    desc: "A brilliant cut solitaire diamond pendant set in 18K white gold chain.",
    icon: "fas fa-gem"
  },
  {
    id: 21,
    name: "Temple Heritage Gold Choker",
    category: "necklaces",
    price: 9200,
    image: "/assets/main-images/necklaces/necklace5.jpeg",
    desc: "Handcrafted choker depicting traditional motifs in antique gold finish.",
    icon: "fas fa-crown"
  },
  {
    id: 22,
    name: "Emerald Bead Gold Necklace",
    category: "necklaces",
    price: 7600,
    image: "/assets/main-images/necklaces/necklace6.jpeg",
    desc: "Vibrant natural emerald beads interspersed with hand-chased gold spheres.",
    icon: "fas fa-gem"
  },
  {
    id: 23,
    name: "Modern Gold Y-Lariat Chain",
    category: "necklaces",
    price: 3100,
    image: "/assets/main-images/necklaces/necklace7.jpeg",
    desc: "Elegant Y-shaped lariat necklace in 18K gold with diamond accents.",
    icon: "fas fa-crown"
  },
  {
    id: 24,
    name: "Vintage Filigree Gold Choker",
    category: "necklaces",
    price: 10500,
    image: "/assets/main-images/necklaces/necklace8.jpeg",
    desc: "Exquisite vintage inspired lace filigree choker in pure 22K yellow gold.",
    icon: "fas fa-crown"
  },

  // Necklace Sets (25-32)
  {
    id: 25,
    name: "Diamond Floral Necklace Set",
    category: "necklace-sets",
    price: 18500,
    image: "/assets/main-images/necklace-sets/necklace-set1.jpeg",
    desc: "A majestic bridal necklace set with matching diamond chandelier earrings.",
    icon: "fas fa-gem"
  },
  {
    id: 26,
    name: "Classic Gold Choker Set",
    category: "necklace-sets",
    price: 12500,
    image: "/assets/main-images/necklace-sets/necklace-set2.jpeg",
    desc: "A traditional choker set in 22K gold, complete with matching stud earrings.",
    icon: "fas fa-crown"
  },
  {
    id: 27,
    name: "Imperial Ruby Bridal Set",
    category: "necklace-sets",
    price: 22000,
    image: "/assets/main-images/necklace-sets/necklace-set3.jpeg",
    desc: "A grand scale bridal set containing matching necklace, earrings, and tikka.",
    icon: "fas fa-gem"
  },
  {
    id: 28,
    name: "Polki Antique Heritage Set",
    category: "necklace-sets",
    price: 16500,
    image: "/assets/main-images/necklace-sets/necklace-set4.jpeg",
    desc: "Handcut Polki diamonds set in 22K gold with intricate meenakari work.",
    icon: "fas fa-crown"
  },
  {
    id: 29,
    name: "Modern Diamond Chevron Set",
    category: "necklace-sets",
    price: 19800,
    image: "/assets/main-images/necklace-sets/necklace-set5.jpeg",
    desc: "Sleek chevron pattern diamond necklace with matching drop earrings.",
    icon: "fas fa-gem"
  },
  {
    id: 30,
    name: "Antique Guttapusalu Gold Set",
    category: "necklace-sets",
    price: 14200,
    image: "/assets/main-images/necklace-sets/necklace-set6.jpeg",
    desc: "Traditional Guttapusalu necklace set loaded with bunches of clean seed pearls.",
    icon: "fas fa-crown"
  },
  {
    id: 31,
    name: "Emerald Royal Majestic Set",
    category: "necklace-sets",
    price: 24500,
    image: "/assets/main-images/necklace-sets/necklace-set7.jpeg",
    desc: "An opulent statement set showcasing rich green emerald drops and solitaires.",
    icon: "fas fa-gem"
  },
  {
    id: 32,
    name: "Gold Filigree Bridal Set",
    category: "necklace-sets",
    price: 15900,
    image: "/assets/main-images/necklace-sets/necklace-set8.jpeg",
    desc: "Fine filigree bridal collar with grand matching jhumka-style earrings.",
    icon: "fas fa-crown"
  }
];

// Premium showcase items
const PREMIUM_ITEMS = [
  {
    id: 101,
    name: "Imperial Diamond Choker",
    image: "/assets/main-images/necklace-sets/necklace-set1.jpeg",
    desc: "A museum-worthy masterwork set in platinum with brilliant marquise diamonds."
  },
  {
    id: 102,
    name: "The Golden Empress Cuffs",
    image: "/assets/main-images/bangles/bangle1.jpeg",
    desc: "A fully handcrafted heavy gold choker and matching cuffs set with uncut diamonds (Polki)."
  },
  {
    id: 103,
    name: "Royal Diamond Drop Earrings",
    image: "/assets/main-images/earrings/earring1.jpeg",
    desc: "Exquisite drop earrings featuring high-carat diamonds and flawless antique gold craftsmanship."
  }
];

const Collection = () => {
  const [filter, setFilter] = useState("all");
  const [sortBy, setSortBy] = useState("default");

  // Filtering logic
  let processedProducts = filter === "all" 
    ? PRODUCT_DATA 
    : PRODUCT_DATA.filter((p) => p.category === filter);

  // Sorting logic
  if (sortBy === "price-low-high") {
    processedProducts = [...processedProducts].sort((a, b) => a.price - b.price);
  } else if (sortBy === "price-high-low") {
    processedProducts = [...processedProducts].sort((a, b) => b.price - a.price);
  } else if (sortBy === "name-a-z") {
    processedProducts = [...processedProducts].sort((a, b) => a.name.localeCompare(b.name));
  }

  return (
    <div className="collection-page-wrapper">
      
      {/* ========================================
         SECTION 1: INNER HERO BANNER
      ======================================== */}
      <section className="inner-banner">
        <div className="inner-banner-glow"></div>
        <SectionTitle 
          title="Our Collections"
          shadowText="Our Collections"
          subtitle="Explore Handcrafted Masterpieces"
          showDivider={true}
          titleClassName="inner-banner-title"
        />
      </section>
      {/* ========================================
         SECTION 1: INNER HERO BANNER END
      ======================================== */}

      {/* ========================================
         SECTION 2: FEATURED COLLECTION
      ======================================== */}
      <section className="featured-collection-section">
        <div className="featured-row">
          
          <div className="featured-text">
            <span className="featured-tag">Seasonal Special</span>
            <h3 className="featured-title">The Royal Crimson Choker</h3>
            <p className="featured-desc">
              Inspired by the grandeur of historical royal court dynasties, our featured piece of the season combines the fire of pigeon-blood Burmese rubies with the icy brilliance of custom pear-cut diamonds, meticulously hand-set in 18K white gold.
            </p>
            <Button text="Pre-Book Consultation" icon="✨" to="/contact" />
          </div>

          <div className="featured-visual">
            <img 
              src="/assets/main-images/necklaces/necklace2.jpeg" 
              alt="Close-up details of a luxury diamond ruby choker" 
              loading="lazy"
            />
          </div>

          </div>
      </section>
      {/* ========================================
         SECTION 2: FEATURED COLLECTION END
      ======================================== */}

      {/* ========================================
         SECTION 3: COLLECTION GRID
      ======================================== */}
      <section className="collection-grid-section">
        <div className="jewelry-container">
          
          {/* Breadcrumbs */}
          <div className="breadcrumbs">
            <Link to="/">Home</Link>
            <span className="separator">/</span>
            <span className="current">Collection</span>
          </div>

          <SectionTitle 
            title="Browse Designs"
            shadowText="Browse Designs"
            subtitle="Curated by Category"
            showDivider={false}
          />

          {/* Dynamic Filter Navigation tabs */}
          <div className="collection-tabs-wrap">
            <button 
              className={`filter-tab ${filter === "all" ? "active" : ""}`}
              onClick={() => setFilter("all")}
            >
              All Designs
            </button>
            <button 
              className={`filter-tab ${filter === "bangles" ? "active" : ""}`}
              onClick={() => setFilter("bangles")}
            >
              Bangles
            </button>
            <button 
              className={`filter-tab ${filter === "earrings" ? "active" : ""}`}
              onClick={() => setFilter("earrings")}
            >
              Earrings
            </button>
            <button 
              className={`filter-tab ${filter === "necklaces" ? "active" : ""}`}
              onClick={() => setFilter("necklaces")}
            >
              Necklaces
            </button>
            <button 
              className={`filter-tab ${filter === "necklace-sets" ? "active" : ""}`}
              onClick={() => setFilter("necklace-sets")}
            >
              Necklace Sets
            </button>
          </div>

          {/* Sorting and Count Controls Bar */}
          <div className="collection-controls-bar">
            <div className="collection-count">
              Showing <span>{processedProducts.length}</span> designs
            </div>
            
            <div className="collection-sort">
              <label htmlFor="sort-select">Sort By:</label>
              <select 
                id="sort-select" 
                value={sortBy} 
                onChange={(e) => setSortBy(e.target.value)}
                className="sort-select"
              >
                <option value="default">Default</option>
                <option value="price-low-high">Price: Low to High</option>
                <option value="price-high-low">Price: High to Low</option>
                <option value="name-a-z">Name: A-Z</option>
              </select>
            </div>
          </div>

          {/* Cards Grid */}
          <div className="jewelry-cards-grid">
            {processedProducts.map((p, idx) => (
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
                        <i className={p.icon}></i>
                      </div>
                      <h3 className="jewelry-card-title">{p.name}</h3>
                      <p className="jewelry-card-description">{p.desc}</p>
                      
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", width: "100%", marginTop: "auto" }}>
                        <span className="details-price" style={{ fontSize: "1.1rem", fontWeight: "600", color: "var(--gold-dark)" }}>
                          ${p.price.toLocaleString()}
                        </span>
                        <Link to={`/product/${p.id}`} style={{ textDecoration: "none" }}>
                          <Button text="View Details" icon="✨" className="jewelry-card-cta" />
                        </Link>
                      </div>

                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>
      {/* ========================================
         SECTION 3: COLLECTION GRID END
      ======================================== */}

      {/* ========================================
         SECTION 4: PREMIUM COLLECTION SHOWCASE
      ======================================== */}
      <section className="premium-showcase-section">
        <div className="premium-showcase-container">
          
          <div className="premium-showcase-header">
            <SectionTitle 
              title="The Signature Reserve"
              shadowText="The Signature Reserve"
              subtitle="Rare · Exceptional · Hand-Numbered"
              showDivider={false}
            />
          </div>

          <div className="premium-showcase-grid">
            {PREMIUM_ITEMS.map((item) => (
              <div key={item.id} className="premium-showcase-card">
                <div className="premium-card-image">
                  <img src={item.image} alt={item.name} loading="lazy" />
                </div>
                <div className="premium-card-body">
                  <h4 className="premium-card-title">{item.name}</h4>
                  <p className="premium-card-desc">{item.desc}</p>
                  <Link to="/contact">
                    <button className="premium-card-btn">Inquire Privately</button>
                  </Link>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>
      {/* ========================================
         SECTION 4: PREMIUM COLLECTION SHOWCASE END
      ======================================== */}

      {/* ========================================
         SECTION 5: CTA SECTION
      ======================================== */}
      <section className="cta-section">
        <div className="cta-container">
          <SectionTitle 
            title="Design Your Custom Piece"
            shadowText="Design Your Custom Piece"
            subtitle="Artisanal Collaboration"
            showDivider={false}
          />
          <p className="cta-description">
            Bring your dream jewelry to life. Book a dedicated sketch-and-render session with our lead designers.
          </p>
          <Button text="Request Custom Inquire" icon="✨" to="/contact" />
        </div>
      </section>
      {/* ========================================
         SECTION 5: CTA SECTION END
      ======================================== */}

    </div>
  );
};
/* ========================================
   COLLECTION PAGE END
======================================== */

export default Collection;
