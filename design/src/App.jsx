import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";
import PageLoader from "./components/PageLoader/PageLoader";
import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import AppRoutes from "./routes";

/* ========================================
   SCROLL TO TOP HELPER START
======================================== */
const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant" // Snap directly on route change for smooth rendering
    });
  }, [pathname]);

  return null;
};
/* ========================================
   SCROLL TO TOP HELPER END
======================================== */

const App = () => {
  return (
    <div className="app-container">
      {/* ========================================
          PAGE LOADER START
      ======================================== */}
      <PageLoader />
      {/* ========================================
          PAGE LOADER END
      ======================================== */}

      <ScrollToTop />
      
      {/* Sticky header navbar */}
      <Header />

      {/* Main page content area */}
      <main className="main-content">
        <AppRoutes />
      </main>

      {/* Branded gold footer */}
      <Footer />
    </div>
  );
};

export default App;
