import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Github,
  Linkedin,
  MapPin,
  GraduationCap,
} from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function Hero() {
  const roles = personalInfo.animatedRoles;
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    let timeout;

    if (!isDeleting && displayedText.length < currentRole.length) {
      timeout = setTimeout(() => {
        setDisplayedText(currentRole.slice(0, displayedText.length + 1));
      }, 65);
    } else if (!isDeleting && displayedText.length === currentRole.length) {
      timeout = setTimeout(() => setIsDeleting(true), 1700);
    } else if (isDeleting && displayedText.length > 0) {
      timeout = setTimeout(() => {
        setDisplayedText(currentRole.slice(0, displayedText.length - 1));
      }, 36);
    } else if (isDeleting && displayedText.length === 0) {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }

    return () => clearTimeout(timeout);
  }, [displayedText, isDeleting, roleIndex, roles]);

  return (
    <section id="home" className="hero">
      <div className="container hero-grid">
        <div>
          <div className="hero-badge">
            <span className="pulse-dot" aria-hidden="true" />
            <span>{personalInfo.role}</span>
          </div>

          <h1 className="hero-title">
            Hello, I&apos;m <span className="gradient-text">{personalInfo.name}!</span>
          </h1>

          <p className="hero-subtitle-line">{personalInfo.subHeadline}</p>

          <div className="hero-animated-role" aria-live="polite">
            <span>&gt; {displayedText}</span>
            <span className="cursor-blink" aria-hidden="true" />
          </div>

          <p className="hero-intro">{personalInfo.introduction}</p>

          <div className="hero-cta-row">
            <a href="#projects" className="btn btn-primary">
              View My Projects
              <ArrowRight size={18} />
            </a>
          </div>

          <div className="hero-meta-row">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="social-pill"
              aria-label="GitHub Profile"
            >
              <Github size={17} />
              <span>GitHub</span>
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="social-pill"
              aria-label="LinkedIn Profile"
            >
              <Linkedin size={17} />
              <span>LinkedIn</span>
            </a>
            <span className="social-pill">
              <GraduationCap size={17} />
              <span>{personalInfo.currentSemester} • Class of {personalInfo.graduationYear}</span>
            </span>
            <span className="social-pill">
              <MapPin size={17} />
              <span>{personalInfo.stateCountry}</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
