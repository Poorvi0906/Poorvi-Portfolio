import { Layers } from 'lucide-react';
import { projects } from '../data/portfolioData';
import SectionHeader from './SectionHeader';
import './Projects.css';

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <SectionHeader
          label="03 / Featured Projects"
          title="Selected builds, freelance work & research."
          description="Projects spanning mobile productivity, augmented reality, freelance web development, machine learning research, and social impact."
        />

        <div className="projects__grid">
          {projects.map((project) => (
            <article key={project.id} className="card project-card">
              <div className="project-card__top">
                <span className="project-card__number">{project.number}</span>
                <span className="project-card__category">
                  <Layers size={13} aria-hidden="true" />
                  {project.category}
                </span>
              </div>

              <h3 className="project-card__title">{project.title}</h3>
              <p className="project-card__subtitle">{project.subtitle}</p>
              {project.role && (
                <p className="project-card__role">Role: {project.role}</p>
              )}
              <p className="project-card__desc">{project.description}</p>

              <ul className="project-card__tags" aria-label="Technologies and topics">
                {project.tags.map((tag) => (
                  <li key={tag} className="project-card__tag">
                    {tag}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
