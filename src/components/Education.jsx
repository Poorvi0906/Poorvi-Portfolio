import { GraduationCap } from 'lucide-react';
import { education } from '../data/portfolioData';
import SectionHeader from './SectionHeader';
import './Education.css';

export default function Education() {
  return (
    <section id="education" className="section">
      <div className="container">
        <SectionHeader
          label="05 / Education"
          title="Academic foundation."
        />

        <div className="education__list">
          {education.map((edu) => (
            <article key={edu.degree} className="card education__card">
              <div className="education__icon" aria-hidden="true">
                <GraduationCap size={24} />
              </div>

              <div className="education__body">
                <div className="education__top">
                  <div>
                    <h3 className="education__degree">{edu.degree}</h3>
                    <p className="education__institution">{edu.institution}</p>
                  </div>
                  <span className="education__period">{edu.period}</span>
                </div>
                <p className="education__focus">{edu.focus}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
