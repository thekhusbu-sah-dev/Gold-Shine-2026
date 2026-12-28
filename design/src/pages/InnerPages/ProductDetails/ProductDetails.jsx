import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import SectionTitle from "../../../components/SectionTitle/SectionTitle";
import Button from "../../../components/Button/Button";
import "../InnerPages.css";

// Mock products database
const PRODUCTS_DB = {
  // Bangles (1 to 8)
  1: {
    name: "Classic 22K Gold Bangle Set",
    category: "Bangles",
    price: "$3,200",
    images: [
      "/assets/main-images/bangles/bangle1.jpeg",
      "/assets/main-images/bangles/bangle2.jpeg",
      "/assets/main-images/bangles/bangle3.jpeg",
      "/assets/main-images/bangles/bangle4.jpeg"
    ],
    desc: "A stunning set of 22K yellow gold bangles, detailed with traditional hand engravings. Perfectly calibrated for weight and elegance, these bangles present a timeless heirloom quality.",
    specs: {
      metal: "22K Yellow Gold",
      metalWeight: "24.5 Grams",
      hallmark: "BIS Hallmark Certified",
      purity: "91.6% Pure Gold",
      finish: "High Polish Gold"
    }
  },
  2: {
    name: "Royal Antique Gold Kara",
    category: "Bangles",
    price: "$4,100",
    images: [
      "/assets/main-images/bangles/bangle2.jpeg",
      "/assets/main-images/bangles/bangle3.jpeg",
      "/assets/main-images/bangles/bangle4.jpeg",
      "/assets/main-images/bangles/bangle5.jpeg"
    ],
    desc: "Antique finished heavy gold kara featuring intricate filigree work and security clasp. Generational artistry shines through the meticulously carved traditional motifs.",
    specs: {
      metal: "22K Antique Gold",
      metalWeight: "32.0 Grams",
      hallmark: "BIS Hallmark Certified",
      purity: "91.6% Pure Gold",
      finish: "Antique Matte Finish"
    }
  },
  3: {
    name: "Modern Minimalist Gold Kada",
    category: "Bangles",
    price: "$2,500",
    images: [
      "/assets/main-images/bangles/bangle3.jpeg",
      "/assets/main-images/bangles/bangle4.jpeg",
      "/assets/main-images/bangles/bangle5.jpeg",
      "/assets/main-images/bangles/bangle6.jpeg"
    ],
    desc: "Sleek and polished 18K yellow gold kada, perfect for everyday contemporary wear. Designed with comfort fit inside curves and a premium hidden lock system.",
    specs: {
      metal: "18K Yellow Gold",
      metalWeight: "18.2 Grams",
      hallmark: "BIS Hallmark Certified",
      purity: "75.0% Pure Gold",
      finish: "Mirror Polish Finish"
    }
  },
  4: {
    name: "Filigree Bridal Bangles",
    category: "Bangles",
    price: "$5,200",
    images: [
      "/assets/main-images/bangles/bangle4.jpeg",
      "/assets/main-images/bangles/bangle5.jpeg",
      "/assets/main-images/bangles/bangle6.jpeg",
      "/assets/main-images/bangles/bangle7.jpeg"
    ],
    desc: "Ornate wedding bangles showcasing generations-old Indian filigree artwork, hand-soldered by master karigars for your special celebration.",
    specs: {
      metal: "22K Yellow Gold",
      metalWeight: "38.5 Grams",
      hallmark: "BIS Hallmark Certified",
      purity: "91.6% Pure Gold",
      finish: "Antique Gold Filigree"
    }
  },
  5: {
    name: "Embossed Gold Floral Kada",
    category: "Bangles",
    price: "$3,800",
    images: [
      "/assets/main-images/bangles/bangle5.jpeg",
      "/assets/main-images/bangles/bangle6.jpeg",
      "/assets/main-images/bangles/bangle7.jpeg",
      "/assets/main-images/bangles/bangle8.jpeg"
    ],
    desc: "Stunning floral motifs embossed on a solid 22K gold kada band. Each petal is individually chased by hand, giving the bracelet an incredible texture and dimension.",
    specs: {
      metal: "22K Yellow Gold",
      metalWeight: "28.0 Grams",
      hallmark: "BIS Hallmark Certified",
      purity: "91.6% Pure Gold",
      finish: "Hand-Embossed Satin Finish"
    }
  },
  6: {
    name: "Elysian Diamond Gold Cuffs",
    category: "Bangles",
    price: "$7,500",
    images: [
      "/assets/main-images/bangles/bangle6.jpeg",
      "/assets/main-images/bangles/bangle7.jpeg",
      "/assets/main-images/bangles/bangle8.jpeg",
      "/assets/main-images/bangles/bangle1.jpeg"
    ],
    desc: "Luxury 18K gold cuffs inset with brilliant micro-pave solitaire diamonds. A statement accessory bringing modern luxury and timeless diamond brilliance.",
    specs: {
      metal: "18K White & Yellow Gold",
      metalWeight: "22.4 Grams",
      diamondWeight: "2.4 Carats Total",
      diamondClarity: "VVS-VS",
      diamondColor: "G-H Color"
    }
  },
  7: {
    name: "Ornate Temple Gold Kada",
    category: "Bangles",
    price: "$4,600",
    images: [
      "/assets/main-images/bangles/bangle7.jpeg",
      "/assets/main-images/bangles/bangle8.jpeg",
      "/assets/main-images/bangles/bangle1.jpeg",
      "/assets/main-images/bangles/bangle2.jpeg"
    ],
    desc: "Heritage temple jewelry design handcrafted in pure gold with matte finish. Portrays traditional iconography carved with master level precision.",
    specs: {
      metal: "22K Yellow Gold",
      metalWeight: "34.2 Grams",
      hallmark: "BIS Hallmark Certified",
      purity: "91.6% Pure Gold",
      finish: "Temple Matte Polish"
    }
  },
  8: {
    name: "Varanasi Heritage Bangles",
    category: "Bangles",
    price: "$6,100",
    images: [
      "/assets/main-images/bangles/bangle8.jpeg",
      "/assets/main-images/bangles/bangle1.jpeg",
      "/assets/main-images/bangles/bangle2.jpeg",
      "/assets/main-images/bangles/bangle3.jpeg"
    ],
    desc: "Exquisite handcrafted bangles inspired by traditional Varanasi art forms, blending floral engravings with hand-dyed enamel highlights.",
    specs: {
      metal: "22K Yellow Gold",
      metalWeight: "42.0 Grams",
      hallmark: "BIS Hallmark Certified",
      purity: "91.6% Pure Gold",
      finish: "Enamel Detailing"
    }
  },

  // Earrings (9 to 16)
  9: {
    name: "Maharani Gold Jhumkas",
    category: "Earrings",
    price: "$3,200",
    images: [
      "/assets/main-images/earrings/earring1.jpeg",
      "/assets/main-images/earrings/earring2.jpeg",
      "/assets/main-images/earrings/earring3.jpeg",
      "/assets/main-images/earrings/earring4.jpeg"
    ],
    desc: "Traditional heavy chandelier jhumka earrings featuring exquisite filigree art and gold droplets, handcrafted in 22K yellow gold.",
    specs: {
      metal: "22K Antique Yellow Gold",
      metalWeight: "18.6 Grams",
      hallmark: "BIS Hallmark Certified",
      finish: "Antique Gold Polish"
    }
  },
  10: {
    name: "Ornate Emerald Drop Earrings",
    category: "Earrings",
    price: "$5,400",
    images: [
      "/assets/main-images/earrings/earring2.jpeg",
      "/assets/main-images/earrings/earring3.jpeg",
      "/assets/main-images/earrings/earring4.jpeg",
      "/assets/main-images/earrings/earring5.jpeg"
    ],
    desc: "Stunning drop earrings set with premium emeralds and micro-pave diamonds. The intense green color of the emeralds contrasts beautifully with gold details.",
    specs: {
      metal: "18K Yellow Gold",
      metalWeight: "9.2 Grams",
      emeraldWeight: "3.2 Carats",
      diamondWeight: "1.2 Carats"
    }
  },
  11: {
    name: "Classic Diamond Studs",
    category: "Earrings",
    price: "$2,800",
    images: [
      "/assets/main-images/earrings/earring3.jpeg",
      "/assets/main-images/earrings/earring4.jpeg",
      "/assets/main-images/earrings/earring5.jpeg",
      "/assets/main-images/earrings/earring6.jpeg"
    ],
    desc: "Elegant 18K white gold studs featuring certified brilliant-cut diamonds. Minimalistic and sophisticated, suitable for everyday luxury.",
    specs: {
      metal: "18K White Gold",
      metalWeight: "3.2 Grams",
      diamondWeight: "1.0 Carat Total",
      diamondClarity: "VVS2",
      certification: "GIA Certified"
    }
  },
  12: {
    name: "Royal Gold Drop Earrings",
    category: "Earrings",
    price: "$1,950",
    images: [
      "/assets/main-images/earrings/earring4.jpeg",
      "/assets/main-images/earrings/earring5.jpeg",
      "/assets/main-images/earrings/earring6.jpeg",
      "/assets/main-images/earrings/earring7.jpeg"
    ],
    desc: "Delicate dewdrop shape earrings handcrafted in polished 22K yellow gold. Simple, lightweight, and incredibly elegant.",
    specs: {
      metal: "22K Yellow Gold",
      metalWeight: "8.5 Grams",
      hallmark: "BIS Hallmark Certified",
      finish: "High Polish Finish"
    }
  },
  13: {
    name: "Antique Gold Jhumka Hoops",
    category: "Earrings",
    price: "$3,400",
    images: [
      "/assets/main-images/earrings/earring5.jpeg",
      "/assets/main-images/earrings/earring6.jpeg",
      "/assets/main-images/earrings/earring7.jpeg",
      "/assets/main-images/earrings/earring8.jpeg"
    ],
    desc: "A beautiful fusion of traditional jhumkas and modern gold hoop earrings. Handcrafted detailing in antique matte yellow gold.",
    specs: {
      metal: "22K Yellow Gold",
      metalWeight: "14.8 Grams",
      hallmark: "BIS Hallmark Certified",
      finish: "Antique Matte Finish"
    }
  },
  14: {
    name: "Diamond Floral Drop Earrings",
    category: "Earrings",
    price: "$6,200",
    images: [
      "/assets/main-images/earrings/earring6.jpeg",
      "/assets/main-images/earrings/earring7.jpeg",
      "/assets/main-images/earrings/earring8.jpeg",
      "/assets/main-images/earrings/earring1.jpeg"
    ],
    desc: "Sparkling floral cluster drops featuring round and marquise cut diamonds. Set in 18K white gold for ultimate sparkle.",
    specs: {
      metal: "18K White Gold",
      metalWeight: "11.2 Grams",
      diamondWeight: "2.8 Carats Total",
      diamondClarity: "VVS1-VVS2"
    }
  },
  15: {
    name: "Contemporary Gold Threaders",
    category: "Earrings",
    price: "$1,500",
    images: [
      "/assets/main-images/earrings/earring7.jpeg",
      "/assets/main-images/earrings/earring8.jpeg",
      "/assets/main-images/earrings/earring1.jpeg",
      "/assets/main-images/earrings/earring2.jpeg"
    ],
    desc: "Minimalist threader earrings in 18K gold for a subtle luxury look. Features a solid gold bar that threads smoothly through the ear lobe.",
    specs: {
      metal: "18K Yellow Gold",
      metalWeight: "4.5 Grams",
      hallmark: "BIS Hallmark Certified",
      finish: "High Polish Finish"
    }
  },
  16: {
    name: "Pearl Drop Gold Chandeliers",
    category: "Earrings",
    price: "$3,900",
    images: [
      "/assets/main-images/earrings/earring8.jpeg",
      "/assets/main-images/earrings/earring1.jpeg",
      "/assets/main-images/earrings/earring2.jpeg",
      "/assets/main-images/earrings/earring3.jpeg"
    ],
    desc: "Ornate chandelier earrings adorned with premium South Sea pearl droplets. Suspended from structured gold filigree webs.",
    specs: {
      metal: "22K Yellow Gold",
      metalWeight: "16.4 Grams",
      pearlType: "South Sea Pearls",
      hallmark: "BIS Hallmark Certified"
    }
  },

  // Necklaces (17 to 24)
  17: {
    name: "Royal Peacock Bridal Necklace",
    category: "Necklaces",
    price: "$12,800",
    images: [
      "/assets/main-images/necklaces/necklace1.jpeg",
      "/assets/main-images/necklaces/necklace2.jpeg",
      "/assets/main-images/necklaces/necklace3.jpeg",
      "/assets/main-images/necklaces/necklace4.jpeg"
    ],
    desc: "Intricately detailed heritage necklace studded with diamonds and rubies. Presents a classic peacock center sculpture.",
    specs: {
      metal: "22K Yellow Gold",
      metalWeight: "48.2 Grams",
      gemstones: "Natural Rubies",
      diamondWeight: "3.5 Carats"
    }
  },
  18: {
    name: "Golden Dewdrop Pendant Necklace",
    category: "Necklaces",
    price: "$2,400",
    images: [
      "/assets/main-images/necklaces/necklace2.jpeg",
      "/assets/main-images/necklaces/necklace3.jpeg",
      "/assets/main-images/necklaces/necklace4.jpeg",
      "/assets/main-images/necklaces/necklace5.jpeg"
    ],
    desc: "A delicate 18K yellow gold chain featuring a single teardrop diamond pendant. Perfect for layering or everyday wear.",
    specs: {
      metal: "18K Yellow Gold",
      metalWeight: "5.5 Grams",
      diamondWeight: "0.8 Carats",
      diamondClarity: "VS1"
    }
  },
  19: {
    name: "Classic Gold Collar Necklace",
    category: "Necklaces",
    price: "$8,500",
    images: [
      "/assets/main-images/necklaces/necklace3.jpeg",
      "/assets/main-images/necklaces/necklace4.jpeg",
      "/assets/main-images/necklaces/necklace5.jpeg",
      "/assets/main-images/necklaces/necklace6.jpeg"
    ],
    desc: "A solid collar necklace in polished 22K gold showing premium flexibility. Sits perfectly on the collarbone.",
    specs: {
      metal: "22K Yellow Gold",
      metalWeight: "36.4 Grams",
      hallmark: "BIS Hallmark Certified",
      finish: "Mirror Polish Finish"
    }
  },
  20: {
    name: "Diamond Solitaire Pendant",
    category: "Necklaces",
    price: "$4,900",
    images: [
      "/assets/main-images/necklaces/necklace4.jpeg",
      "/assets/main-images/necklaces/necklace5.jpeg",
      "/assets/main-images/necklaces/necklace6.jpeg",
      "/assets/main-images/necklaces/necklace7.jpeg"
    ],
    desc: "A brilliant cut solitaire diamond pendant set in 18K white gold chain. High clarity and certified stone quality.",
    specs: {
      metal: "18K White Gold",
      metalWeight: "4.8 Grams",
      diamondWeight: "1.2 Carats",
      certification: "GIA Certified"
    }
  },
  21: {
    name: "Temple Heritage Gold Choker",
    category: "Necklaces",
    price: "$9,200",
    images: [
      "/assets/main-images/necklaces/necklace5.jpeg",
      "/assets/main-images/necklaces/necklace6.jpeg",
      "/assets/main-images/necklaces/necklace7.jpeg",
      "/assets/main-images/necklaces/necklace8.jpeg"
    ],
    desc: "Handcrafted choker depicting traditional motifs in antique gold finish. A stunning statement piece reflecting rich heritage.",
    specs: {
      metal: "22K Yellow Gold",
      metalWeight: "41.5 Grams",
      hallmark: "BIS Hallmark Certified",
      finish: "Antique Gold Matte"
    }
  },
  22: {
    name: "Emerald Bead Gold Necklace",
    category: "Necklaces",
    price: "$7,600",
    images: [
      "/assets/main-images/necklaces/necklace6.jpeg",
      "/assets/main-images/necklaces/necklace7.jpeg",
      "/assets/main-images/necklaces/necklace8.jpeg",
      "/assets/main-images/necklaces/necklace1.jpeg"
    ],
    desc: "Vibrant natural emerald beads interspersed with hand-chased gold spheres. Strung on premium silk thread with adjustable thread chord.",
    specs: {
      metal: "22K Yellow Gold",
      metalWeight: "18.5 Grams (Gold parts)",
      stoneType: "Natural Emerald Beads",
      certification: "SGL Certified"
    }
  },
  23: {
    name: "Modern Gold Y-Lariat Chain",
    category: "Necklaces",
    price: "$3,100",
    images: [
      "/assets/main-images/necklaces/necklace7.jpeg",
      "/assets/main-images/necklaces/necklace8.jpeg",
      "/assets/main-images/necklaces/necklace1.jpeg",
      "/assets/main-images/necklaces/necklace2.jpeg"
    ],
    desc: "Elegant Y-shaped lariat necklace in 18K gold with diamond accents. Adds a touch of sophistication to formal layouts.",
    specs: {
      metal: "18K Yellow Gold",
      metalWeight: "9.8 Grams",
      diamondWeight: "0.4 Carats Total",
      finish: "Mirror Polish Finish"
    }
  },
  24: {
    name: "Vintage Filigree Gold Choker",
    category: "Necklaces",
    price: "$10,500",
    images: [
      "/assets/main-images/necklaces/necklace8.jpeg",
      "/assets/main-images/necklaces/necklace1.jpeg",
      "/assets/main-images/necklaces/necklace2.jpeg",
      "/assets/main-images/necklaces/necklace3.jpeg"
    ],
    desc: "Exquisite vintage inspired lace filigree choker in pure 22K yellow gold. Fully adjustable gold chain closure on back.",
    specs: {
      metal: "22K Yellow Gold",
      metalWeight: "44.0 Grams",
      hallmark: "BIS Hallmark Certified",
      finish: "Filigree Matte Polish"
    }
  },

  // Necklace Sets (25 to 32)
  25: {
    name: "Diamond Floral Necklace Set",
    category: "Necklace Sets",
    price: "$18,500",
    images: [
      "/assets/main-images/necklace-sets/necklace-set1.jpeg",
      "/assets/main-images/necklace-sets/necklace-set2.jpeg",
      "/assets/main-images/necklace-sets/necklace-set3.jpeg",
      "/assets/main-images/necklace-sets/necklace-set4.jpeg"
    ],
    desc: "A majestic bridal necklace set with matching diamond chandelier earrings. Presenting intricate floral clusters of marquise diamonds.",
    specs: {
      metal: "18K White Gold",
      metalWeight: "58.4 Grams",
      diamondWeight: "12.5 Carats Total",
      diamondClarity: "VVS1-VVS2",
      certification: "GIA Certified"
    }
  },
  26: {
    name: "Classic Gold Choker Set",
    category: "Necklace Sets",
    price: "$12,500",
    images: [
      "/assets/main-images/necklace-sets/necklace-set2.jpeg",
      "/assets/main-images/necklace-sets/necklace-set3.jpeg",
      "/assets/main-images/necklace-sets/necklace-set4.jpeg",
      "/assets/main-images/necklace-sets/necklace-set5.jpeg"
    ],
    desc: "A traditional choker set in 22K gold, complete with matching stud earrings. Handcrafted detailing and timeless design legacy.",
    specs: {
      metal: "22K Antique Yellow Gold",
      metalWeight: "38.2 Grams",
      hallmark: "BIS Hallmark Certified",
      purity: "91.6% Pure Gold"
    }
  },
  27: {
    name: "Imperial Ruby Bridal Set",
    category: "Necklace Sets",
    price: "$22,000",
    images: [
      "/assets/main-images/necklace-sets/necklace-set3.jpeg",
      "/assets/main-images/necklace-sets/necklace-set4.jpeg",
      "/assets/main-images/necklace-sets/necklace-set5.jpeg",
      "/assets/main-images/necklace-sets/necklace-set6.jpeg"
    ],
    desc: "A grand scale bridal set containing matching necklace, earrings, and tikka. Adorned with high-grade rubies and white gold layers.",
    specs: {
      metal: "18K White Gold",
      metalWeight: "65.5 Grams",
      rubyWeight: "14.2 Carats",
      diamondWeight: "6.8 Carats"
    }
  },
  28: {
    name: "Polki Antique Heritage Set",
    category: "Necklace Sets",
    price: "$16,500",
    images: [
      "/assets/main-images/necklace-sets/necklace-set4.jpeg",
      "/assets/main-images/necklace-sets/necklace-set5.jpeg",
      "/assets/main-images/necklace-sets/necklace-set6.jpeg",
      "/assets/main-images/necklace-sets/necklace-set7.jpeg"
    ],
    desc: "Handcut Polki diamonds set in 22K gold with intricate meenakari work on back. Generational legacy craftsmanship.",
    specs: {
      metal: "22K Yellow Gold",
      metalWeight: "52.0 Grams",
      stoneType: "Polki (Uncut) Diamonds",
      hallmark: "BIS Hallmark Certified"
    }
  },
  29: {
    name: "Modern Diamond Chevron Set",
    category: "Necklace Sets",
    price: "$19,800",
    images: [
      "/assets/main-images/necklace-sets/necklace-set5.jpeg",
      "/assets/main-images/necklace-sets/necklace-set6.jpeg",
      "/assets/main-images/necklace-sets/necklace-set7.jpeg",
      "/assets/main-images/necklace-sets/necklace-set8.jpeg"
    ],
    desc: "Sleek chevron pattern diamond necklace with matching drop earrings. Perfectly matches contemporary evening gowns.",
    specs: {
      metal: "18K White Gold",
      metalWeight: "44.8 Grams",
      diamondWeight: "9.5 Carats Total",
      diamondClarity: "VVS2"
    }
  },
  30: {
    name: "Antique Guttapusalu Gold Set",
    category: "Necklace Sets",
    price: "$14,200",
    images: [
      "/assets/main-images/necklace-sets/necklace-set6.jpeg",
      "/assets/main-images/necklace-sets/necklace-set7.jpeg",
      "/assets/main-images/necklace-sets/necklace-set8.jpeg",
      "/assets/main-images/necklace-sets/necklace-set1.jpeg"
    ],
    desc: "Traditional Guttapusalu necklace set loaded with bunches of clean seed pearls. Hand-carved central deity emblem.",
    specs: {
      metal: "22K Antique Gold",
      metalWeight: "49.5 Grams",
      pearlType: "Basra Seed Pearls",
      hallmark: "BIS Hallmark Certified"
    }
  },
  31: {
    name: "Emerald Royal Majestic Set",
    category: "Necklace Sets",
    price: "$24,500",
    images: [
      "/assets/main-images/necklace-sets/necklace-set7.jpeg",
      "/assets/main-images/necklace-sets/necklace-set8.jpeg",
      "/assets/main-images/necklace-sets/necklace-set1.jpeg",
      "/assets/main-images/necklace-sets/necklace-set2.jpeg"
    ],
    desc: "An opulent statement set showcasing rich green emerald drops and solitaires. Set in platinum-plated white gold chains.",
    specs: {
      metal: "18K White Gold",
      metalWeight: "68.2 Grams",
      emeraldWeight: "16.5 Carats",
      diamondWeight: "8.2 Carats"
    }
  },
  32: {
    name: "Gold Filigree Bridal Set",
    category: "Necklace Sets",
    price: "$15,900",
    images: [
      "/assets/main-images/necklace-sets/necklace-set8.jpeg",
      "/assets/main-images/necklace-sets/necklace-set1.jpeg",
      "/assets/main-images/necklace-sets/necklace-set2.jpeg",
      "/assets/main-images/necklace-sets/necklace-set3.jpeg"
    ],
    desc: "Fine filigree bridal collar with grand matching jhumka-style earrings. Detailed with golden bead droplets.",
    specs: {
      metal: "22K Yellow Gold",
      metalWeight: "54.8 Grams",
      hallmark: "BIS Hallmark Certified",
      finish: "Filigree Polished Gold"
    }
  }
};

const ProductDetails = () => {
  const { productId = "1" } = useParams();
  
  // Resolve product or fallback to product 1
  const product = PRODUCTS_DB[productId] || PRODUCTS_DB["1"];
  const [activeImage, setActiveImage] = useState(product.images[0]);

  // Sync activeImage on product path change
  useEffect(() => {
    setActiveImage(product.images[0]);
  }, [product]);

  return (
    <div className="product-details-page">
      
      {/* ========================================
         SECTION 1: INNER HERO BANNER
      ======================================== */}
      <section 
        className="inner-banner"
        style={{
          background: `linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.85)), url("${product.images[1]}")`,
          backgroundSize: "cover",
          backgroundPosition: "center"
        }}
      >
        <div className="inner-banner-glow"></div>
        <SectionTitle 
          title="Ornament Details"
          shadowText="Ornament Details"
          subtitle={product.category}
          showDivider={true}
          titleClassName="inner-banner-title"
        />
      </section>
      {/* ========================================
         SECTION 1: INNER HERO BANNER END
      ======================================== */}

      {/* ========================================
         SECTION 2: CONTENT SECTION (Grid Details)
      ======================================== */}
      <section className="details-section">
        <div className="details-container">
          <div className="details-grid">
            
            {/* Left side: Image Showcase gallery */}
            <div className="details-gallery">
              <div className="details-main-img">
                <img src={activeImage} alt={product.name} />
              </div>
              <div className="details-thumbs">
                {product.images.map((imgUrl, idx) => (
                  <div 
                    key={idx} 
                    className={`details-thumb ${activeImage === imgUrl ? "active" : ""}`}
                    onClick={() => setActiveImage(imgUrl)}
                  >
                    <img src={imgUrl} alt={`${product.name} view ${idx + 1}`} />
                  </div>
                ))}
              </div>
            </div>

            {/* Right side: Information and specs */}
            <div className="details-info">
              <span className="details-category">{product.category}</span>
              <h2 className="details-title">{product.name}</h2>
              <div className="details-price">{product.price}</div>
              <p className="details-desc">{product.desc}</p>

              <div className="specs-table-wrap">
                <h4 className="specs-table-title">Specifications</h4>
                <table className="specs-table">
                  <tbody>
                    {Object.entries(product.specs).map(([key, value]) => (
                      <tr key={key}>
                        <td>
                          {key.replace(/([A-Z])/g, " $1").replace(/^./, (str) => str.toUpperCase())}
                        </td>
                        <td>{value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div style={{ marginTop: "15px" }}>
                <Link to="/contact">
                  <Button text="Book Private Viewing" icon="✨" />
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>
      {/* ========================================
         SECTION 2: CONTENT SECTION END
      ======================================== */}

      {/* ========================================
         SECTION 3: GALLERY / SHOWCASE (Related items)
      ======================================= */}
      <section className="showcase-gallery-section">
        <div className="details-container">
          <SectionTitle 
            title="Related Ornaments"
            shadowText="Related Ornaments"
            subtitle="Explore Curated Matches"
            showDivider={false}
          />

          <div className="showcase-gallery-grid">
            {product.images.map((url, idx) => (
              <div key={idx} className="showcase-gallery-card">
                <img src={url} alt={`Related item detail ${idx + 1}`} loading="lazy" />
                <div className="showcase-card-overlay">
                  <h4 className="showcase-card-title">Matching Design {idx + 1}</h4>
                  <span className="showcase-card-category">{product.category}</span>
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
            title="Custom Sizing & Adjustments"
            shadowText="Custom Sizing & Adjustments"
            subtitle="Bespoke Metal Finishes"
            showDivider={false}
          />
          <p className="cta-description">
            Need this item in a different size, band metal, or gemstone configuration? Our lead karigars will customize it for you.
          </p>
          <Link to="/contact">
            <Button text="Inquire About Sizing" icon="✨" />
          </Link>
        </div>
      </section>
      {/* ========================================
         SECTION 4: CTA SECTION END
      ======================================== */}

    </div>
  );
};

export default ProductDetails;
