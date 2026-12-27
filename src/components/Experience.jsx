import { Briefcase } from 'lucide-react';
import { experiences } from '../data/portfolioData';
import SectionHeader from './SectionHeader';
import './Experience.css';

export default function Experience() {
  return (
    <section id="experience" className="section section-alt">
      <div className="container">
        <SectionHeader
          label="04 / Experience"
          title="Hands-on startup & research experience."
        />

        <div className="experience__timeline">
          {experiences.map((exp) => (
            <article key={`${exp.role}-${exp.organization}`} className="card experience__card">
              <div className="experience__header">
                <div className="experience__title-group">
                  <div className="experience__icon" aria-hidden="true">
                    <Briefcase size={20} />
                  </div>
                  <div>
                    <h3 className="experience__role">{exp.role}</h3>
                    <p className="experience__org">
                      {exp.organization} · <span>{exp.context}</span>
                    </p>
                  </div>
                </div>
                <span className="experience__period">{exp.period}</span>
              </div>

              <ul className="experience__highlights">
                {exp.highlights.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
