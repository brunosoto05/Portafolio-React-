import { useState } from "react";
import "./About.css";

const TABS = ["About Me", "What I Do"];

export default function About() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section className="about" id="about">
      <div className="about-inner">
        <p className="section-tag">About</p>
        <h2 className="section-title">Who I Am</h2>

        <div className="about-tabs">
          {TABS.map((tab, i) => (
            <button
              key={tab}
              className={`about-tab ${activeTab === i ? "about-tab-active" : ""}`}
              onClick={() => setActiveTab(i)}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="about-content">
          {activeTab === 0 && (
            <div className="about-panel">
              <p>
                I am a proactive and solution-oriented developer focused on
                making things work better, faster, and more efficiently. I
                quickly analyze situations, understand what a project needs,
                and execute effectively even in areas where I need to learn
                something new.
              </p>
              <p>
                I bring commitment, adaptability, and a strong mindset for
                solving problems. I take initiative, simplify processes, and
                focus on getting results that matter.
              </p>
            </div>
          )}

          {activeTab === 1 && (
            <div className="about-panel about-grid">
              <div className="about-card">
                <span className="about-card-icon">🌐</span>
                <h3>Web Development</h3>
                <p>Building clean, scalable websites and web apps focused on user experience and performance.</p>
              </div>
              <div className="about-card">
                <span className="about-card-icon">⚙️</span>
                <h3>Tech Solutions</h3>
                <p>Solving technical problems and building backend systems with Java and modern tools.</p>
              </div>
              <div className="about-card">
                <span className="about-card-icon">🤖</span>
                <h3>Generative AI</h3>
                <p>Leveraging AI tools to optimize workflows, automate tasks and enhance productivity.</p>
              </div>
              <div className="about-card">
                <span className="about-card-icon">📊</span>
                <h3>Data & Organization</h3>
                <p>Structuring and managing information for better control and decision-making.</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}