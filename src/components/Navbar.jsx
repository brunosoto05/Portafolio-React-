import { useState, useEffect } from "react";
import "./Navbar.css";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = ["About", "Skills", "Projects", "Experience", "Contact"];

  return (
    <nav className={scrolled ? "navbar navbar-scrolled" : "navbar"}>
      <a href="#hero" className="navbar-logo">Bruno Soto</a>
      <ul className={menuOpen ? "navbar-links navbar-open" : "navbar-links"}>
        {links.map((link) => (
          <li key={link}>
            <a href={"#" + link.toLowerCase()} onClick={() => setMenuOpen(false)}>
              {link}
            </a>
          </li>
        ))}
      </ul>
      <button className="navbar-burger" onClick={() => setMenuOpen(!menuOpen)}>
        <span />
        <span />
        <span />
      </button>
    </nav>
  );
}