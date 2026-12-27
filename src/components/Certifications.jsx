import { Award } from 'lucide-react';
import { certifications } from '../data/portfolioData';
import SectionHeader from './SectionHeader';
import './Certifications.css';

export default function Certifications() {
  return (
    <section id="certifications" className="section section-alt">
      <div className="container">
        <SectionHeader
          label="06 / Certifications"
          title="Verified credentials & coursework."
        />

        <div className="certifications__grid">
          {certifications.map((cert) => (
            <article key={cert.title} className="card cert-card">
              <div className="cert-card__header">
                <div className="cert-card__icon" aria-hidden="true">
                  <Award size={19} />
                </div>
                <span className="cert-card__category">{cert.category}</span>
              </div>

              <h3 className="cert-card__title">{cert.title}</h3>
              <p className="cert-card__issuer">Issued by {cert.issuer}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
