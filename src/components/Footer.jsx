import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <p className="footer-name">Bruno Soto</p>
        <p className="footer-copy">© {new Date().getFullYear()} — All rights reserved</p>
      </div>
    </footer>
  );
}