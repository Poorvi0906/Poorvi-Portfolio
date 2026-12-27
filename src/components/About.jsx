import { Code2, Smartphone, BarChart3 } from 'lucide-react';
import { profile } from '../data/portfolioData';
import SectionHeader from './SectionHeader';
import './About.css';

const focusIcons = [Code2, Smartphone, BarChart3];

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <SectionHeader
          label="01 / About Me"
          title="Curious builder focused on clean software & data."
        />

        <div className="about__grid">
          <div className="about__bio">
            {profile.aboutParagraphs.map((paragraph, index) => (
              <p key={index} className="about__paragraph">
                {paragraph}
              </p>
            ))}

            <div className="about__meta">
              <div className="about__meta-item">
                <span className="about__meta-label">Location</span>
                <span className="about__meta-value">{profile.location}</span>
              </div>
              <div className="about__meta-item">
                <span className="about__meta-label">University</span>
                <span className="about__meta-value">{profile.institution}</span>
              </div>
              <div className="about__meta-item">
                <span className="about__meta-label">Degree</span>
                <span className="about__meta-value">
                  {profile.degree} ({profile.graduation})
                </span>
              </div>
            </div>
          </div>

          <div className="about__pillars">
            {profile.focusAreas.map((area, idx) => {
              const Icon = focusIcons[idx] || Code2;
              return (
                <article key={area.title} className="card about__pillar-card">
                  <div className="about__pillar-icon" aria-hidden="true">
                    <Icon size={20} />
                  </div>
                  <div>
                    <h3 className="about__pillar-title">{area.title}</h3>
                    <p className="about__pillar-desc">{area.description}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
