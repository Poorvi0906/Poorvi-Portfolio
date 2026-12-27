import { skillCategories } from '../data/portfolioData';
import SectionHeader from './SectionHeader';
import './Skills.css';

export default function Skills() {
  return (
    <section id="skills" className="section section-alt">
      <div className="container">
        <SectionHeader
          label="02 / Technical Skills"
          title="Languages, frameworks & tools."
          description="Core technologies across software development, mobile applications, data analysis, and interface design."
        />

        <div className="skills__grid">
          {skillCategories.map((group) => (
            <div key={group.category} className="card skills__card">
              <h3 className="skills__category">{group.category}</h3>
              <ul className="skills__list">
                {group.skills.map((skill) => (
                  <li key={skill} className="skills__pill">
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
