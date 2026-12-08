import React, { useState } from 'react';
import { Check, Copy, Github, Linkedin, Mail, Send } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { getEmailComposeUrl } from '../utils/emailLinks';
import { useScrollReveal } from '../hooks/useScrollReveal';
import SectionHeader from './SectionHeader';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export default function Contact() {
  const [ref, isVisible] = useScrollReveal();
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.subject.trim() || formData.subject.trim().length < 3) {
      nextErrors.subject = 'Please add a short subject.';
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      nextErrors.message = 'Please write a message of at least 10 characters.';
    }
    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (submitted) setSubmitted(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const composeUrl = getEmailComposeUrl({
      subject: `[Portfolio Contact] ${formData.subject.trim()}`,
      body: `Hi Sinchana,\n\nMy name is ${formData.name.trim()} (${formData.email.trim()}).\n\n${formData.message.trim()}`,
    });

    setSubmitted(true);
    setFormData(INITIAL_FORM);
    window.open(composeUrl, '_blank', 'noopener,noreferrer');
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Fallback if clipboard API is unavailable
    }
  };

  return (
    <section id="contact" className="section section-alt">
      <div className="container">
        <SectionHeader
          eyebrow="Contact Me"
          title="Say Hello!"
          subtitle="Open to student collaborations, project ideas, study groups, and learning opportunities."
        />

        <div ref={ref} className={`contact-grid reveal ${isVisible ? 'visible' : ''}`}>
          <div className="card contact-info-card">
            <div>
              <h3>Get in Touch</h3>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '1.25rem' }}>
                Whether you want to talk about web development, AI projects, or college tech initiatives, feel free to reach out anytime.
              </p>

              <div className="contact-channels">
                <div className="contact-channel-item">
                  <div className="channel-left">
                    <div className="skill-icon-box" aria-hidden="true">
                      <Mail size={18} />
                    </div>
                    <div className="channel-text">
                      <div className="channel-label">Email</div>
                      <a href={getEmailComposeUrl()} target="_blank" rel="noopener noreferrer" className="channel-value">
                        {personalInfo.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                  >
                    {copiedEmail ? <Check size={14} /> : <Copy size={14} />}
                    {copiedEmail ? 'Copied' : 'Copy'}
                  </button>
                </div>

                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-channel-item"
                >
                  <div className="channel-left">
                    <div className="skill-icon-box" aria-hidden="true">
                      <Github size={18} />
                    </div>
                    <div className="channel-text">
                      <div className="channel-label">GitHub</div>
                      <div className="channel-value">github.com/BVSINCHANA-16</div>
                    </div>
                  </div>
                  <span className="profile-chip">Visit</span>
                </a>

                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-channel-item"
                >
                  <div className="channel-left">
                    <div className="skill-icon-box" aria-hidden="true">
                      <Linkedin size={18} />
                    </div>
                    <div className="channel-text">
                      <div className="channel-label">LinkedIn</div>
                      <div className="channel-value">B V Sinchana</div>
                    </div>
                  </div>
                  <span className="profile-chip">Connect</span>
                </a>
              </div>
            </div>

            <div style={{ paddingTop: '0.75rem', borderTop: '1px solid var(--border-subtle)' }}>
              <p className="contact-closing">&ldquo;{personalInfo.contactClosing}&rdquo;</p>
              <div style={{ marginTop: '0.85rem' }}>
                <a href={getEmailComposeUrl()} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm">
                  <Mail size={15} />
                  Send Direct Email
                </a>
              </div>
            </div>
          </div>

          <div className="card contact-form-card">
            <h3 style={{ fontSize: '1.35rem', marginBottom: '0.4rem' }}>Send a Quick Message</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1.25rem' }}>
              Fill out the form below to validate your message and open a pre-filled Gmail draft.
            </p>

            <form onSubmit={handleSubmit} className="form-grid" noValidate>
              <div className="form-field">
                <label htmlFor="contact-name">Your Name</label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.name)}
                />
                {errors.name && <span className="form-error">{errors.name}</span>}
              </div>

              <div className="form-field">
                <label htmlFor="contact-email">Your Email</label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.email)}
                />
                {errors.email && <span className="form-error">{errors.email}</span>}
              </div>

              <div className="form-field">
                <label htmlFor="contact-subject">Subject</label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  placeholder="Project collaboration, question, or hello!"
                  value={formData.subject}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.subject)}
                />
                {errors.subject && <span className="form-error">{errors.subject}</span>}
              </div>

              <div className="form-field">
                <label htmlFor="contact-message">Message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  placeholder="Write your message here..."
                  value={formData.message}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.message)}
                />
                {errors.message && <span className="form-error">{errors.message}</span>}
              </div>

              <button type="submit" className="btn btn-primary" style={{ justifySelf: 'start' }}>
                <Send size={16} />
                Compose Email Message
              </button>

              {submitted && (
                <div className="form-success-banner" role="status">
                  Message validated! Gmail should open with a pre-filled draft to{' '}
                  {personalInfo.email}.
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
