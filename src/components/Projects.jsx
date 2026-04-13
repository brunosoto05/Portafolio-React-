import { useState } from "react";
import { PROJECTS } from "../data/data";
import "./Projects.css";

export default function Projects() {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [imgIndex, setImgIndex] = useState(0);

  const prev = () => setCurrent(current === 0 ? PROJECTS.length - 1 : current - 1);
  const next = () => setCurrent(current === PROJECTS.length - 1 ? 0 : current + 1);

  const openModal = (project) => {
    setSelected(project);
    setImgIndex(0);
  };

  return (
    <section className="projects" id="projects">
      <div className="projects-inner">
        <p className="section-tag">Work</p>
        <h2 className="section-title">Projects</h2>

        <div className="carousel">
          <button className="carousel-btn" onClick={prev}>←</button>
          <div className="carousel-track">
            {PROJECTS.map((project, i) => (
              <div
                key={project.id}
                className={i === current ? "carousel-card carousel-active" : "carousel-card"}
                onClick={() => i === current && openModal(project)}
              >
                <span className="carousel-type">{project.type}</span>
                <h3 className="carousel-title">{project.title}</h3>
                <p className="carousel-desc">{project.description}</p>
                <div className="carousel-tech">
                  {project.tech.map((t) => (
                    <span key={t} className="tech-tag">{t}</span>
                  ))}
                </div>
                {i === current && (
                  <button className="carousel-view-btn">View Details</button>
                )}
              </div>
            ))}
          </div>
          <button className="carousel-btn" onClick={next}>→</button>
        </div>

        <div className="carousel-dots">
          {PROJECTS.map((_, i) => (
            <button
              key={i}
              className={i === current ? "carousel-dot dot-active" : "carousel-dot"}
              onClick={() => setCurrent(i)}
            />
          ))}
        </div>
      </div>

      {selected && (
        <div className="project-overlay" onClick={() => setSelected(null)}>
          <div className="project-modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelected(null)}>X</button>
            <span className="carousel-type">{selected.type}</span>
            <h2 className="modal-title">{selected.title}</h2>
            <p className="modal-desc">{selected.description}</p>

            {selected.images && selected.images.length > 0 && (
              <div className="modal-images">
                <img
                  src={selected.images[imgIndex]}
                  alt={selected.title}
                  className="modal-img"
                />
                {selected.images.length > 1 && (
                  <div className="modal-img-controls">
                    <button
                      onClick={() => setImgIndex(imgIndex === 0 ? selected.images.length - 1 : imgIndex - 1)}
                      className="modal-img-btn"
                    >←</button>
                    <span>{imgIndex + 1} / {selected.images.length}</span>
                    <button
                      onClick={() => setImgIndex(imgIndex === selected.images.length - 1 ? 0 : imgIndex + 1)}
                      className="modal-img-btn"
                    >→</button>
                  </div>
                )}
              </div>
            )}

            <div className="carousel-tech" style={{ marginBottom: "24px" }}>
              {selected.tech.map((t) => (
                <span key={t} className="tech-tag">{t}</span>
              ))}
            </div>
            <a href={selected.github} target="_blank" rel="noopener noreferrer" className="modal-github-btn">
              View on GitHub
            </a>
          </div>
        </div>
      )}
    </section>
  );
}