import React, { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";

/* ========================================
   REUSABLE CTA BUTTON START
======================================== */
const Button = ({ text = "Explore Now", icon = "✨", onClick, to, type = "button", className = "", loading: externalLoading }) => {
  const wrapperRef = useRef(null);
  const buttonRef = useRef(null);
  const [clickStars, setClickStars] = useState([]);
  const [localLoading, setLocalLoading] = useState(false);
  const navigate = useNavigate();

  const isLoading = externalLoading !== undefined ? externalLoading : localLoading;

  // Magnetic Hover Event Handlers
  const handleMouseMove = (e) => {
    if (!wrapperRef.current || !buttonRef.current || isLoading) return;

    const rect = wrapperRef.current.getBoundingClientRect();
    const isInside = 
      e.clientX >= rect.left &&
      e.clientX <= rect.right &&
      e.clientY >= rect.top &&
      e.clientY <= rect.bottom;

    if (isInside) {
      const btnRect = buttonRef.current.getBoundingClientRect();
      const centerX = btnRect.left + btnRect.width / 2;
      const centerY = btnRect.top + btnRect.height / 2;
      let deltaX = e.clientX - centerX;
      let deltaY = e.clientY - centerY;
      
      const maxMove = 12;
      deltaX = Math.min(maxMove, Math.max(-maxMove, deltaX));
      deltaY = Math.min(maxMove, Math.max(-maxMove, deltaY));

      buttonRef.current.style.transform = `translate(${deltaX}px, ${deltaY}px) scale(1.02)`;
    } else {
      buttonRef.current.style.transform = "";
    }
  };

  const handleMouseLeave = () => {
    if (buttonRef.current) {
      buttonRef.current.style.transform = "";
    }
  };

  // Click handler (Creates star burst effect and navigates/executes actions immediately)
  const handleClick = (e) => {
    if (isLoading) {
      e.preventDefault();
      return;
    }

    // Generate 3 gold burst stars
    const directions = [
      { tx: -55, ty: -65 },
      { tx: 55, ty: -70 },
      { tx: 0, ty: -85 }
    ];

    const newStars = directions.map((dir, idx) => {
      const rx = (Math.random() - 0.5) * 25;
      const ry = (Math.random() - 0.5) * 20;
      return {
        id: Date.now() + idx + Math.random(),
        tx: `${dir.tx + rx}px`,
        ty: `${dir.ty + ry}px`,
        delay: `${idx * 0.07}s`
      };
    });

    setClickStars((prev) => [...prev, ...newStars]);

    // Clean up stars after animation duration
    setTimeout(() => {
      setClickStars((prev) => prev.filter((s) => !newStars.find((ns) => ns.id === s.id)));
    }, 1500);

    // Call onClick or navigate immediately
    if (onClick) {
      onClick(e);
    } else if (to) {
      navigate(to);
    }
  };

  return (
    <div className={`premium-cta-container ${className}`}>
      <div 
        className="magnetic-wrapper" 
        ref={wrapperRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        <button 
          className="premium-btn" 
          ref={buttonRef}
          onClick={handleClick}
          type={type}
        >
          {/* Spinner or default icon */}
          {isLoading ? (
            <span className="loading-spinner"></span>
          ) : (
            icon && <span className="btn-icon">{icon}</span>
          )}

          <span className="btn-text">
            {isLoading ? "Loading..." : text}
          </span>

          {/* Click stars overlay */}
          <span className="star-container">
            {clickStars.map((star) => (
              <span
                key={star.id}
                className="star"
                style={{
                  left: "50%",
                  top: "50%",
                  transform: "translate(-50%, -50%) scale(0.2)",
                  animationDelay: star.delay,
                  "--tx": star.tx,
                  "--ty": star.ty
                }}
              >
                ✦
              </span>
            ))}
          </span>
        </button>
      </div>
    </div>
  );
};
/* ========================================
   REUSABLE CTA BUTTON END
======================================== */

export default Button;
