import { ArrowRight, ChevronDown } from 'lucide-react';
import { profile } from '../data/portfolioData';
import './Hero.css';

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="container hero__grid">
        <div className="hero__content fade-up">
          <div className="hero__badge">
            <span className="hero__badge-dot" aria-hidden="true" />
            <span>
              {profile.degree} · {profile.institution} · Class of {profile.graduation}
            </span>
          </div>

          <p className="hero__greeting">Hi, I&apos;m {profile.name}</p>

          <h1 className="hero__headline">{profile.headline}</h1>

          <div className="hero__identity" aria-label="Professional identity">
            {profile.identity.map((item, idx) => (
              <span key={item} className="hero__identity-item">
                {item}
                {idx < profile.identity.length - 1 && (
                  <span className="hero__identity-sep" aria-hidden="true">
                    /
                  </span>
                )}
              </span>
            ))}
          </div>

          <p className="hero__summary">
            Building structured software, responsive mobile experiences, and
            data-driven Python simulations with clean engineering and purposeful design.
          </p>

          <div className="hero__actions">
            <a href="#projects" className="btn btn-primary">
              Explore Projects
              <ArrowRight size={17} />
            </a>
            <a href="#contact" className="btn btn-secondary">
              Get in Touch
            </a>
          </div>
        </div>

        <div className="hero__visual" aria-hidden="true">
          <div className="geo-orb geo-orb--outer" />
          <div className="geo-orb geo-orb--inner" />
          <svg
            className="geo-svg"
            viewBox="0 0 420 420"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <linearGradient id="cyanGrad" x1="0" y1="0" x2="420" y2="420" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.18" />
              </linearGradient>
              <radialGradient id="coreGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#060b16" stopOpacity="0" />
              </radialGradient>
            </defs>

            <circle cx="210" cy="210" r="175" fill="url(#coreGlow)" />

            {/* Concentric orbital rings */}
            <circle
              cx="210"
              cy="210"
              r="164"
              stroke="url(#cyanGrad)"
              strokeWidth="1"
              strokeDasharray="6 8"
              className="geo-spin-slow"
            />
            <circle
              cx="210"
              cy="210"
              r="124"
              stroke="rgba(148, 163, 184, 0.22)"
              strokeWidth="1"
            />
            <circle
              cx="210"
              cy="210"
              r="84"
              stroke="rgba(34, 211, 238, 0.35)"
              strokeWidth="1"
              strokeDasharray="3 6"
              className="geo-spin-reverse"
            />

            {/* Isometric wireframe hexagon / cube structure */}
            <polygon
              points="210,96 308,153 308,267 210,324 112,267 112,153"
              stroke="url(#cyanGrad)"
              strokeWidth="1.5"
              fill="rgba(15, 23, 42, 0.35)"
            />
            <polyline
              points="112,153 210,210 308,153"
              stroke="rgba(34, 211, 238, 0.65)"
              strokeWidth="1.3"
            />
            <line
              x1="210"
              y1="210"
              x2="210"
              y2="324"
              stroke="rgba(34, 211, 238, 0.65)"
              strokeWidth="1.3"
            />

            {/* Inner geometric diamond */}
            <polygon
              points="210,152 260,210 210,268 160,210"
              stroke="#38bdf8"
              strokeWidth="1.2"
              fill="rgba(34, 211, 238, 0.08)"
            />

            {/* Glowing nodes */}
            <circle cx="210" cy="96" r="4.5" fill="#22d3ee" />
            <circle cx="308" cy="153" r="3.5" fill="#38bdf8" />
            <circle cx="308" cy="267" r="3.5" fill="#22d3ee" />
            <circle cx="210" cy="324" r="4.5" fill="#38bdf8" />
            <circle cx="112" cy="267" r="3.5" fill="#22d3ee" />
            <circle cx="112" cy="153" r="3.5" fill="#38bdf8" />
            <circle cx="210" cy="210" r="6" fill="#22d3ee" />
          </svg>
        </div>
      </div>

      <a href="#about" className="hero__scroll" aria-label="Scroll to About section">
        <ChevronDown size={20} />
      </a>
    </section>
  );
}
