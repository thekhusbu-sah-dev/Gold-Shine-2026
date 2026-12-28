import React, { useState, useEffect, useRef } from "react";
import { Link, NavLink } from "react-router-dom";

/* ========================================
   NAVBAR SCROLL LOGIC START
======================================== */
const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY || document.documentElement.scrollTop;
      if (scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Close dropdown on outside click
  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };

    document.addEventListener("click", handleOutsideClick);
    return () => {
      document.removeEventListener("click", handleOutsideClick);
    };
  }, []);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
    setDropdownOpen(false);
  };

  const toggleDropdown = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDropdownOpen(!dropdownOpen);
  };

  const handleLinkClick = () => {
    setIsOpen(false);
    setDropdownOpen(false);
  };

  return (
    <div className={`header-border-wrap ${isScrolled ? "scrolled" : ""}`} id="headerWrap">
      <div className="header-inner">
        {/* LOGO BRAND */}
        <Link to="/" className="logo" onClick={handleLinkClick}>

          <span>
            shree<b>jewelstudio</b>
          </span>
        </Link>

        {/* HAMBURGER BUTTON */}
        <button className="hamburger" id="hamburger" onClick={toggleMenu} aria-label="Toggle menu">
          <i className={isOpen ? "fas fa-times" : "fas fa-bars"}></i>
        </button>

        {/* NAV LINKS */}
        <ul className={`nav-links ${isOpen ? "open" : ""}`} id="navLinks">
          <li>
            <NavLink to="/" end onClick={handleLinkClick}>
              Home
            </NavLink>
          </li>

          {/* COLLECTION DROPDOWN TRIGGER */}
          <li
            className="nav-item"
            id="dropTrigger"
            ref={dropdownRef}
            onMouseEnter={() => window.innerWidth > 820 && setDropdownOpen(true)}
            onMouseLeave={() => window.innerWidth > 820 && setDropdownOpen(false)}
          >
            <div className="nav-collection-wrap" style={{ display: "flex", alignItems: "center" }}>
              <NavLink to="/collection" onClick={handleLinkClick}>
                Collections
              </NavLink>
              <span
                onClick={toggleDropdown}
                className="chevron-wrap"
                style={{
                  cursor: "pointer",
                  padding: "8px 6px",
                  color: "var(--text-secondary)",
                  display: "flex",
                  alignItems: "center"
                }}
              >
                <i className={`fas fa-chevron-down ${dropdownOpen ? "rotate" : ""}`} style={{ fontSize: "11px", transition: "transform 0.3s" }}></i>
              </span>
            </div>
            <div className={`dropdown ${dropdownOpen ? "open" : ""}`} id="dropdownMenu">
              <NavLink to="/category/rings" onClick={handleLinkClick}>Rings</NavLink>
              <NavLink to="/category/earrings" onClick={handleLinkClick}>Earrings</NavLink>
              <NavLink to="/category/necklaces" onClick={handleLinkClick}>Necklaces</NavLink>
              <NavLink to="/category/necklacesets" onClick={handleLinkClick}>Necklace Sets</NavLink>
            </div>
          </li>

          <li>
            <NavLink to="/services" onClick={handleLinkClick}>
              Services
            </NavLink>
          </li>

          <li>
            <NavLink to="/about" onClick={handleLinkClick}>
              About
            </NavLink>
          </li>
          <li>
            <NavLink to="/contact" onClick={handleLinkClick}>
              Contact
            </NavLink>
          </li>
        </ul>
      </div>
    </div>
  );
};
/* ========================================
   NAVBAR SCROLL LOGIC END
======================================== */

export default Header;
