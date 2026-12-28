import React, { useEffect, useRef, useState } from "react";
import Swiper from "swiper";
import { EffectCoverflow, Autoplay, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/navigation";
import "./Gallery.css";

const GALLERY_IMAGES = [
  { src: "/assets/main-images/necklace-sets/necklace-set1.jpeg", alt: "Gold Diamond Necklace Set" },
  { src: "/assets/main-images/necklaces/necklace3.jpeg", alt: "Luxury Gold Collar Necklace" },
  { src: "/assets/main-images/bangles/bangle1.jpeg", alt: "Classic 22K Gold Bangle Set" },
  { src: "/assets/main-images/earrings/earring2.jpeg", alt: "Ornate Emerald Drop Earrings" },
  { src: "/assets/main-images/necklace-sets/necklace-set7.jpeg", alt: "Emerald Royal Majestic Set" },
  { src: "/assets/main-images/bangles/bangle6.jpeg", alt: "Elysian Diamond Gold Cuffs" },
  { src: "/assets/main-images/earrings/earring6.jpeg", alt: "Diamond Floral Drop Earrings" },
  { src: "/assets/main-images/necklaces/necklace7.jpeg", alt: "Modern Gold Y-Lariat Chain" }
];

const Gallery = () => {
  const progressCircleRef = useRef(null);
  const progressLabelRef = useRef(null);
  const swiperRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    const swiper = new Swiper(".gallery-swiper", {
      modules: [EffectCoverflow, Autoplay, Navigation],
      effect: "coverflow",
      grabCursor: true,
      centeredSlides: true,
      slidesPerView: "auto",
      initialSlide: 2,
      loop: true,
      speed: 750,
      coverflowEffect: {
        rotate: 0,
        stretch: -50,
        depth: 260,
        modifier: 1,
        slideShadows: true,
      },
      autoplay: {
        delay: 3000,
        disableOnInteraction: false,
        pauseOnMouseEnter: true,
      },
      navigation: {
        nextEl: ".swiper-button-next-custom",
        prevEl: ".swiper-button-prev-custom",
      },
      breakpoints: {
        0: {
          slidesPerView: 1,
          centeredSlides: true,
          coverflowEffect: {
            stretch: 0,
            depth: 200,
          }
        },
        640: {
          slidesPerView: "auto",
          centeredSlides: true,
          coverflowEffect: {
            stretch: -40,
            depth: 240,
          }
        },
        1024: {
          slidesPerView: "auto",
          centeredSlides: true,
          coverflowEffect: {
            stretch: -50,
            depth: 260,
          }
        }
      },
      on: {
        autoplayTimeLeft(s, time, progress) {
          const normalized = 1 - progress;
          const circumference = 69.1;
          const offset = circumference * normalized;
          if (progressCircleRef.current) {
            progressCircleRef.current.style.strokeDashoffset = offset;
          }
          if (progressLabelRef.current) {
            const remaining = Math.ceil(time / 1000);
            progressLabelRef.current.textContent = remaining + "s";
          }
        },
      },
    });

    swiperRef.current = swiper;

    return () => {
      if (swiper) swiper.destroy();
    };
  }, []);

  const handleProgressClick = (e) => {
    e.stopPropagation();
    const swiperInstance = swiperRef.current;
    if (!swiperInstance) return;

    if (swiperInstance.autoplay.running) {
      swiperInstance.autoplay.stop();
      setIsPlaying(false);
    } else {
      swiperInstance.autoplay.start();
      setIsPlaying(true);
    }
  };

  return (
    <section className="gallery-section-wrapper" id="luxury-gallery">
      {/* ===== HEADER ===== */}
      <div className="gallery-header">
        <div className="badge">
          <i className="fas fa-gem"></i> collection
          <i className="fas fa-gem" style={{ marginLeft: "4px" }}></i>
        </div>
        <h2>Timeless <span>Elegance</span></h2>
        <div className="ornament">
          <span className="line"></span>
          <i className="fas fa-star"></i>
          <i className="fas fa-star" style={{ opacity: 0.2, fontSize: "0.5rem" }}></i>
          <i className="fas fa-star"></i>
          <span className="line"></span>
        </div>
      </div>

      {/* ===== CAROUSEL ===== */}
      <div className="carousel-wrapper">
        <div className="swiper gallery-swiper">
          <div className="swiper-wrapper">
            {GALLERY_IMAGES.map((img, idx) => (
              <div key={idx} className="swiper-slide gallery-slide">
                <img src={img.src} alt={img.alt} />
              </div>
            ))}
          </div>
        </div>

        {/* ===== NAVIGATION ===== */}
        <div className="swiper-button-prev-custom">
          <i className="fas fa-chevron-left"></i>
        </div>
        <div className="swiper-button-next-custom">
          <i className="fas fa-chevron-right"></i>
        </div>

        {/* ===== AUTOPLAY PROGRESS ===== */}
        <div 
          className="autoplay-progress" 
          id="autoplayProgress" 
          onClick={handleProgressClick}
          style={{ cursor: "pointer", opacity: isPlaying ? 1 : 0.5 }}
        >
          <span className="pause-icon">
            <i className={isPlaying ? "fas fa-pause" : "fas fa-play"}></i>
          </span>
          <span ref={progressLabelRef}>3s</span>
          <div className="progress-ring">
            <svg viewBox="0 0 26 26">
              <circle className="bg-circle" cx="13" cy="13" r="11" />
              <circle 
                className="fg-circle" 
                ref={progressCircleRef} 
                cx="13" 
                cy="13" 
                r="11" 
                style={{
                  strokeDasharray: "69.1",
                  strokeDashoffset: "69.1"
                }}
              />
            </svg>
          </div>
        </div>
      </div>

      {/* ===== FOOTER ===== */}
      <div
        style={{
          textAlign: "center",
          marginTop: "44px",
          color: "#b8b0a4",
          fontSize: "0.70rem",
          letterSpacing: "1.5px",
          fontWeight: 300,
          textTransform: "uppercase",
          opacity: 0.4
        }}
      >
        <span style={{ display: "inline-flex", alignItems: "center", gap: "14px" }}>
          <span style={{ width: "30px", height: "1px", background: "rgba(184,148,42,0.10)" }}></span>
          <span>
            <i className="fas fa-gem" style={{ marginRight: "6px", fontSize: "0.5rem" }}></i>
            fine jewelry
            <i className="fas fa-gem" style={{ marginLeft: "6px", fontSize: "0.5rem" }}></i>
          </span>
          <span style={{ width: "30px", height: "1px", background: "rgba(184,148,42,0.10)" }}></span>
        </span>
      </div>
    </section>
  );
};

export default Gallery;
