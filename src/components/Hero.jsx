import "./Hero.css";

export default function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="hero-content">
        <div className="hero-text">
          <p className="hero-tag">Web Developer & Tech Enthusiast</p>
          <h1 className="hero-name">Bruno<br />Soto</h1>
          <p className="hero-bio">
            Proactive and solution-oriented developer focused on building
            clean, functional and scalable web experiences.
          </p>
          <div className="hero-btns">
            <a href="#projects" className="hero-btn-primary">View Projects</a>
            <a href="#contact" className="hero-btn-secondary">Contact Me</a>
          </div>
        </div>
        <div className="hero-image-wrap">
          <img src="/foto.jpg" alt="Bruno Soto" className="hero-img" />
        </div>
      </div>
    </section>
  );
}