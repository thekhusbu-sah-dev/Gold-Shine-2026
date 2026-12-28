import React, { useState, useEffect } from "react";
import "./PageLoader.css";

/* ========================================
   PAGE LOADER START
======================================== */
const PageLoader = () => {
  const [visible, setVisible] = useState(true);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    // 2-3 seconds loading transition
    const loadingTimer = setTimeout(() => {
      setFadeOut(true);
    }, 2200);

    // Completely unmount after transition completes (800ms fade animation duration)
    const destroyTimer = setTimeout(() => {
      setVisible(false);
    }, 3000);

    return () => {
      clearTimeout(loadingTimer);
      clearTimeout(destroyTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div className={`global-page-loader ${fadeOut ? "fade-out" : ""}`}>
      <div className="loader-glow"></div>
      <div className="loader-brand-wrapper">
        <div className="loader-logo-icon" style={{ overflow: "hidden", background: "none", boxShadow: "none" }}>
        </div>
        <div className="loader-brand-text">
          shree<b>jewelstudio</b>
        </div>
        <div className="loader-progress-wrap">
          <div className="loader-progress-fill"></div>
        </div>
      </div>
    </div>
  );
};
/* ========================================
   PAGE LOADER END
======================================== */

export default PageLoader;
