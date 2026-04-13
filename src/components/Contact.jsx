import { CONTACT } from "../data/data";
import "./Contact.css";

export default function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="contact-inner">
        <p className="section-tag">Get In Touch</p>
        <h2 className="section-title">Contact</h2>

        <div className="contact-cards">
          <a href={"mailto:" + CONTACT.email} className="contact-card">
            <span className="contact-icon">✉️</span>
            <div>
              <p className="contact-label">Email</p>
              <p className="contact-value">{CONTACT.email}</p>
            </div>
          </a>

          <a href={CONTACT.github} target="_blank" rel="noopener noreferrer" className="contact-card">
            <span className="contact-icon">🐙</span>
            <div>
              <p className="contact-label">GitHub</p>
              <p className="contact-value">github.com/brunosoto05</p>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}