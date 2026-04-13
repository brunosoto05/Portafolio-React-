import { useState } from "react";
import "./Experience.css";

const EXPERIENCES = [
  {
    id: 1,
    company: "Soul Creative Agency",
    role: "Web Developer",
    period: "2024",
    description:
      "Built and maintained scalable websites focused on user experience and business growth. Worked on frontend development and digital solutions for various clients.",
  },
];

export default function Experience() {
  const [open, setOpen] = useState(null);

  const toggle = (id) => setOpen((prev) => (prev === id ? null : id));

  return (
    <section className="experience" id="experience">
      <div className="experience-inner">
        <p className="section-tag">Background</p>
        <h2 className="section-title">Experience</h2>

        <div className="accordion">
          {EXPERIENCES.map((exp) => (
            <div
              key={exp.id}
              className={`accordion-item ${open === exp.id ? "accordion-open" : ""}`}
            >
              <button
                className="accordion-header"
                onClick={() => toggle(exp.id)}
              >
                <div className="accordion-left">
                  <span className="accordion-role">{exp.role}</span>
                  <span className="accordion-company">{exp.company}</span>
                </div>
                <div className="accordion-right">
                  <span className="accordion-period">{exp.period}</span>
                  <span className="accordion-icon">
                    {open === exp.id ? "−" : "+"}
                  </span>
                </div>
              </button>

              {open === exp.id && (
                <div className="accordion-body">
                  <p>{exp.description}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}