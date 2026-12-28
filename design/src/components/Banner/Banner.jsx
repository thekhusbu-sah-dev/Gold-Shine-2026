import React, { useState, useEffect, useRef } from "react";
import { gsap } from "gsap";
import Button from "../Button/Button";
import "./Banner.css";

// Slides configuration data
const SLIDE_DATA = [
  {
    id: 0,
    video: "/assets/slide1.mp4",
    tagline: "TIMELESS JEWELLERY · TRUSTED FOR OVER 30 YEARS",
    heading: "CRAFTED ELEGANCE THAT DEFINES LUXURY",
    description:
      "Serving customers with trust and quality for over 30 years. Discover customized, bridal, silver, antique, and collectibles jewelry crafted with precision and passion.",
  },
  {
    id: 1,
    video: "/assets/slide2.mp4",
    tagline: "DESIGNS THAT SPEAK · CREATIVITY UNBOUND",
    heading: "DESIGNS THAT SPEAK WITHOUT WORDS",
    description:
      "From customized bridal designs to fine silver and antique jewelry, our collections bring creativity to life. Experience jewelry that is not just worn, but truly remembered.",
  },
  {
    id: 2,
    video: "/assets/slide3.mp4",
    tagline: "HERITAGE · CRAFT · CONTEMPORARY SHINE",
    heading: "WHERE TRADITION MEETS MODERN SHINE",
    description:
      "We blend heritage craftsmanship with contemporary design to create customized, silver, and antique jewelry. A perfect harmony of culture, beauty, and modern sophistication.",
  },
];

const AUTOPLAY_DURATION = 6000; // 6 seconds per slide

/* ========================================
   HERO BANNER SECTION START
======================================== */
const Banner = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [burstParticles, setBurstParticles] = useState([]);
  
  // Refs
  const mainVideoRef = useRef(null);
  const leftVideoRef = useRef(null);
  const rightVideoRef = useRef(null);
  const playPromiseRef = useRef({});
  
  const slideTextRef = useRef(null);
  const whiteFrameRef = useRef(null);
  const titleWrapperRef = useRef(null);
  const titleSectionRef = useRef(null);
  
  const activeProgressTweenRef = useRef(null);
  const autoplayIntervalRef = useRef(null);
  
  const totalSlides = SLIDE_DATA.length;
  const currentSlide = SLIDE_DATA[currentIndex];
  
  // Get index of previews
  const prevIndex = (currentIndex - 1 + totalSlides) % totalSlides;
  const nextIndex = (currentIndex + 1) % totalSlides;

  // Golden particle burst trigger
  const triggerBurst = (cx = 0, cy = -40, count = 45) => {
    const generated = Array.from({ length: count }).map((_, idx) => {
      const angle = Math.random() * 2 * Math.PI;
      const distance = 60 + Math.random() * 220;
      const tx = Math.cos(angle) * distance + cx;
      const ty = Math.sin(angle) * distance - 60 + cy;
      const size = 2 + Math.random() * 6;
      
      const hue = 40 + Math.random() * 15;
      const sat = 70 + Math.random() * 30;
      const light = 50 + Math.random() * 30;
      const background = `radial-gradient(circle, hsl(${hue}, ${sat}%, ${light}%), transparent)`;

      return {
        id: Date.now() + idx + Math.random(),
        size,
        tx: `${tx}px`,
        ty: `${ty}px`,
        background,
        delay: `${Math.random() * 0.3}s`
      };
    });

    setBurstParticles(generated);
    setTimeout(() => {
      setBurstParticles([]);
    }, 1500);
  };

  // Video loader safety
  const loadAndPlayVideo = async (videoEl, src, shouldPlay = false) => {
    if (!videoEl) return;
    
    // 1. Resolve and check current active play promise to prevent race conditions
    const currentSrcId = videoEl.src;
    if (currentSrcId && playPromiseRef.current[currentSrcId]) {
      try {
        await playPromiseRef.current[currentSrcId];
      } catch (err) {
        // Safe catch for interrupted play promises
      }
    }
    
    // 2. Pause the video safely
    videoEl.pause();
    
    // 3. Prevent net::ERR_CACHE_OPERATION_NOT_SUPPORTED by only loading if src changed
    const absoluteSrc = src.startsWith("http") || src.startsWith("data:") 
      ? src 
      : window.location.origin + (src.startsWith("/") ? "" : "/") + src;
      
    if (videoEl.src !== absoluteSrc) {
      videoEl.src = src;
      videoEl.load();
    }
    
    // 4. Autoplay only if active slide (shouldPlay is true)
    if (shouldPlay) {
      try {
        const playPromise = videoEl.play();
        playPromiseRef.current[videoEl.src] = playPromise;
        await playPromise;
      } catch (err) {
        // Safe catch for auto-play policy issues in various browsers
        console.log("Slider video auto-play catch:", err.message);
      }
    }
  };

  // Autoplay and Progress circle animations
  const runProgressTween = (index) => {
    const circleSelector = `.dot-${index} .progress-ring-circle`;
    const svgCircle = document.querySelector(circleSelector);
    if (!svgCircle) return;

    const circumference = 2 * Math.PI * 8;
    svgCircle.style.transition = "none";
    svgCircle.style.strokeDasharray = `${circumference}`;
    svgCircle.style.strokeDashoffset = `${circumference}`;
    svgCircle.getBoundingClientRect(); // Trigger reflow

    if (activeProgressTweenRef.current) activeProgressTweenRef.current.kill();

    activeProgressTweenRef.current = gsap.to(svgCircle, {
      strokeDashoffset: 0,
      duration: AUTOPLAY_DURATION / 1000,
      ease: "linear",
      onComplete: () => {
        handleSlideChange(1);
      },
    });
  };

  const startAutoplay = () => {
    if (autoplayIntervalRef.current) clearInterval(autoplayIntervalRef.current);
    autoplayIntervalRef.current = setInterval(() => {
      if (!isAnimating) handleSlideChange(1);
    }, AUTOPLAY_DURATION);
  };

  const resetAutoplay = () => {
    if (autoplayIntervalRef.current) {
      clearInterval(autoplayIntervalRef.current);
    }
    startAutoplay();
  };

  // Trigger main transitions using GSAP
  const executeSlideTransition = (newIdx, dir) => {
    setIsAnimating(true);
    const entranceDir = newIdx % 2 === 0 ? "top" : "bottom";
    const fromY = entranceDir === "top" ? -50 : 50;
    const fromYText = entranceDir === "top" ? -40 : 40;

    // Load videos
    loadAndPlayVideo(mainVideoRef.current, SLIDE_DATA[newIdx].video, true);
    loadAndPlayVideo(leftVideoRef.current, SLIDE_DATA[(newIdx - 1 + totalSlides) % totalSlides].video, false);
    loadAndPlayVideo(rightVideoRef.current, SLIDE_DATA[(newIdx + 1) % totalSlides].video, false);

    // Timeline transitions
    const tl = gsap.timeline({
      onComplete: () => {
        setCurrentIndex(newIdx);
        setIsAnimating(false);
        runProgressTween(newIdx);
        resetAutoplay();
      },
    });

    // Reset white frame and slide text scale
    if (whiteFrameRef.current) {
      tl.fromTo(
        whiteFrameRef.current,
        { y: fromY, opacity: 0, scaleY: 0.95 },
        { y: 0, opacity: 1, scaleY: 1, duration: 0.7, ease: "back.out(0.5)" }
      );
    }

    if (slideTextRef.current) {
      tl.fromTo(
        slideTextRef.current,
        { opacity: 0, y: fromYText },
        { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" },
        "-=0.3"
      );
    }

    // Video scale pulse effect
    if (mainVideoRef.current) {
      gsap.killTweensOf(mainVideoRef.current);
      gsap.fromTo(
        mainVideoRef.current,
        { scale: 1, x: 0 },
        {
          scale: 1.06,
          x: 8,
          duration: 12,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        }
      );
    }

    // Trigger golden burst particle effect
    tl.call(() => {
      triggerBurst(0, -40, 50);
    }, null, "+=0.1");
  };

  const handleSlideChange = (direction) => {
    if (isAnimating) return;
    
    if (activeProgressTweenRef.current) activeProgressTweenRef.current.kill();
    
    const nextIdx = (currentIndex + direction + totalSlides) % totalSlides;
    executeSlideTransition(nextIdx, direction);
  };

  const handleDotClick = (index) => {
    if (isAnimating || index === currentIndex) return;
    
    if (activeProgressTweenRef.current) activeProgressTweenRef.current.kill();
    
    const dir = index > currentIndex ? 1 : -1;
    executeSlideTransition(index, dir);
  };

  // Parallax Title Tilt Effect
  useEffect(() => {
    const section = titleSectionRef.current;
    const wrapper = titleWrapperRef.current;
    if (!section || !wrapper) return;

    const handleMouseMove = (e) => {
      const rect = section.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      const rotX = y * 4;
      const rotY = x * 4;
      wrapper.style.transform = `translateY(-6px) rotateX(${rotX}deg) rotateY(${rotY}deg)`;
    };

    const handleMouseLeave = () => {
      wrapper.style.transform = "translateY(0px) rotateX(0deg) rotateY(0deg)";
      wrapper.style.transition = "transform 0.6s cubic-bezier(0.23, 1, 0.32, 1)";
      setTimeout(() => {
        if (wrapper) wrapper.style.transition = "";
      }, 600);
    };

    section.addEventListener("mousemove", handleMouseMove);
    section.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      if (section) {
        section.removeEventListener("mousemove", handleMouseMove);
        section.removeEventListener("mouseleave", handleMouseLeave);
      }
    };
  }, [currentIndex]);

  // Initial setup on mount
  useEffect(() => {
    // Set initial video scales and motion loop
    if (mainVideoRef.current) {
      loadAndPlayVideo(mainVideoRef.current, SLIDE_DATA[0].video, true);
      gsap.fromTo(
        mainVideoRef.current,
        { scale: 1, x: 0 },
        {
          scale: 1.06,
          x: 8,
          duration: 12,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        }
      );
    }
    
    if (leftVideoRef.current) {
      loadAndPlayVideo(leftVideoRef.current, SLIDE_DATA[prevIndex].video, false);
    }
    
    if (rightVideoRef.current) {
      loadAndPlayVideo(rightVideoRef.current, SLIDE_DATA[nextIndex].video, false);
    }

    // Run autoplay triggers
    runProgressTween(0);
    startAutoplay();

    // Golden burst at slide startup
    setTimeout(() => {
      triggerBurst(0, -40, 50);
    }, 600);

    return () => {
      if (activeProgressTweenRef.current) activeProgressTweenRef.current.kill();
      if (autoplayIntervalRef.current) clearInterval(autoplayIntervalRef.current);
      if (mainVideoRef.current) gsap.killTweensOf(mainVideoRef.current);
    };
  }, []);

  const handleFrameClick = (e) => {
    if (!whiteFrameRef.current) return;
    const rect = whiteFrameRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left - whiteFrameRef.current.offsetWidth / 2;
    const y = e.clientY - rect.top - whiteFrameRef.current.offsetHeight / 2;
    triggerBurst(x * 0.5, y * 0.5, 45);
  };

  const circumference = 2 * Math.PI * 8;

  return (
    <div className="premium-slider-container" id="sliderContainer">
      <div className="slider-grid">
        
        {/* LEFT VIDEO PREVIEW */}
        <div className="preview left-preview" onClick={() => handleSlideChange(-1)}>
          <video 
            className="preview-video" 
            ref={leftVideoRef}
            muted 
            playsInline 
            loop 
            preload="auto"
          />
          <div className="preview-overlay"></div>
        </div>

        {/* CENTER BANNER DISPLAY */}
        <div className="center-banner" id="centerBanner">
          <div className="slide active" id="activeSlide">
            <video 
              className="slide-video" 
              ref={mainVideoRef}
              muted 
              playsInline 
              loop 
              preload="auto"
            />
            <div className="dark-overlay"></div>

            {/* Dynamic content overlays */}
            <div className="slide-text-content" ref={slideTextRef}>
              <div className="premium-title-section" ref={titleSectionRef}>
                <div className="ambient-glow"></div>

                {/* Gold Dust particles */}
                <div className="gold-dust" id="goldDust">
                  {Array.from({ length: 12 }).map((_, i) => (
                    <span key={i} className="dust-particle"></span>
                  ))}
                </div>

                {/* Click golden burst particles */}
                <div className="burst-container" id="burstContainer">
                  {burstParticles.map((p) => (
                    <div
                      key={p.id}
                      className="burst-particle"
                      style={{
                        width: `${p.size}px`,
                        height: `${p.size}px`,
                        background: p.background,
                        animationDelay: p.delay,
                        "--tx": p.tx,
                        "--ty": p.ty
                      }}
                    />
                  ))}
                </div>

                {/* Header Text elements with 3D shadow */}
                <div className="main-title-wrapper" ref={titleWrapperRef}>
                  <h1 className="main-title" id="mainTitle">
                    {currentSlide.heading}
                  </h1>
                  <div className="main-title-shadow" id="titleShadow">
                    {currentSlide.heading}
                  </div>
                </div>

                <span className="sub-title" id="dynamicSubtitle">
                  ✦ {currentSlide.tagline} ✦
                </span>

                <p className="slide-description visible" id="slideDescription">
                  {currentSlide.description}
                </p>

                <div className="title-divider" id="titleDivider" style={{ opacity: 1 }}>
                  <span className="line"></span>
                  <span className="diamond">◆</span>
                  <span className="line"></span>
                </div>

                {/* CTA Button wrapper */}
                <Button text="Explore Now" icon="✨" to="/collection" />

              </div>
            </div>
          </div>

          {/* Decorative frame overlay */}
          <div 
            className="white-frame" 
            id="whiteFrame" 
            ref={whiteFrameRef}
            onClick={handleFrameClick}
            style={{ cursor: "pointer", pointerEvents: "auto" }}
          />
        </div>

        {/* RIGHT VIDEO PREVIEW */}
        <div className="preview right-preview" onClick={() => handleSlideChange(1)}>
          <video 
            className="preview-video" 
            ref={rightVideoRef}
            muted 
            playsInline 
            loop 
            preload="auto"
          />
          <div className="preview-overlay"></div>
        </div>

      </div>

      {/* Navigation slider controls */}
      <button 
        className="slider-arrow prev-arrow" 
        id="prevArrow" 
        onClick={() => handleSlideChange(-1)}
        aria-label="Previous slide"
      >
        &#10094;
      </button>
      <button 
        className="slider-arrow next-arrow" 
        id="nextArrow" 
        onClick={() => handleSlideChange(1)}
        aria-label="Next slide"
      >
        &#10095;
      </button>

      {/* Circular Dot Indicators */}
      <div className="circular-dots" id="dotsContainer">
        {SLIDE_DATA.map((slide, idx) => (
          <div 
            key={slide.id}
            className={`circular-dot dot-${idx} ${idx === currentIndex ? "active" : ""}`}
            onClick={() => handleDotClick(idx)}
          >
            <svg width="24" height="24" viewBox="0 0 24 24">
              <circle cx="12" cy="12" r="8" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="2" />
              <circle 
                className="progress-ring-circle" 
                cx="12" 
                cy="12" 
                r="8" 
                fill="none" 
                stroke="white" 
                strokeWidth="2" 
                strokeLinecap="round" 
                strokeDasharray={`${circumference} ${circumference}`} 
                strokeDashoffset={idx === currentIndex ? undefined : circumference}
              />
            </svg>
          </div>
        ))}
      </div>
    </div>
  );
};
/* ========================================
   HERO BANNER SECTION END
======================================== */

export default Banner;
