import { useState } from 'react';
import { MapPin, GraduationCap, Send, CheckCircle2 } from 'lucide-react';
import { profile } from '../data/portfolioData';
import SectionHeader from './SectionHeader';
import './Contact.css';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      return;
    }
    setSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <SectionHeader
          label="07 / Contact"
          title="Let's connect."
          description="Open to software development, mobile application, and Python data analysis opportunities, collaborations, and internships."
        />

        <div className="contact__grid">
          <div className="card contact__info">
            <h3 className="contact__info-title">Profile Details</h3>
            <p className="contact__info-text">
              Whether you&apos;d like to discuss a project, research idea, or internship
              opportunity, feel free to send a note using the form.
            </p>

            <div className="contact__details">
              <div className="contact__detail-item">
                <div className="contact__detail-icon" aria-hidden="true">
                  <MapPin size={18} />
                </div>
                <div>
                  <span className="contact__detail-label">Location</span>
                  <span className="contact__detail-value">{profile.location}</span>
                </div>
              </div>

              <div className="contact__detail-item">
                <div className="contact__detail-icon" aria-hidden="true">
                  <GraduationCap size={18} />
                </div>
                <div>
                  <span className="contact__detail-label">Education</span>
                  <span className="contact__detail-value">
                    {profile.degree}, {profile.institution} ({profile.graduation})
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="card contact__form-card">
            {submitted ? (
              <div className="contact__success" role="status">
                <CheckCircle2 size={36} className="contact__success-icon" />
                <h3>Message ready</h3>
                <p>
                  Thank you for reaching out! Connect this form to your preferred
                  email endpoint or Formspree/EmailJS service when deploying.
                </p>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setSubmitted(false)}
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form className="contact__form" onSubmit={handleSubmit}>
                <div className="contact__field">
                  <label htmlFor="contact-name">Name</label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    placeholder="Your name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="contact__field">
                  <label htmlFor="contact-email">Email</label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="contact__field">
                  <label htmlFor="contact-message">Message</label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows="4"
                    placeholder="Write your message..."
                    value={formData.message}
                    onChange={handleChange}
                    required
                  />
                </div>

                <button type="submit" className="btn btn-primary contact__submit">
                  Send Message
                  <Send size={16} />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
