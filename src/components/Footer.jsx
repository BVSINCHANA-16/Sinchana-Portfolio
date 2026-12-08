import React from 'react';
import { Github, Heart, Linkedin, Mail } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { getEmailComposeUrl } from '../utils/emailLinks';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <strong style={{ fontFamily: 'var(--font-heading)', fontSize: '1.05rem' }}>
            {personalInfo.name}
          </strong>
          <p style={{ fontSize: '0.86rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
            {personalInfo.role} • {personalInfo.collegeShort} • Class of {personalInfo.graduationYear}
          </p>
        </div>

        <p
          style={{
            fontSize: '0.86rem',
            color: 'var(--text-muted)',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.35rem',
          }}
        >
          Built with React &amp; <Heart size={14} style={{ color: 'var(--accent-lavender)' }} /> © {year}
        </p>

        <div className="footer-links">
          <a
            href={getEmailComposeUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="icon-btn"
            aria-label="Email Sinchana"
            title="Email"
          >
            <Mail size={17} />
          </a>
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="icon-btn"
            aria-label="GitHub"
            title="GitHub"
          >
            <Github size={17} />
          </a>
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="icon-btn"
            aria-label="LinkedIn"
            title="LinkedIn"
          >
            <Linkedin size={17} />
          </a>
        </div>
      </div>
    </footer>
  );
}
