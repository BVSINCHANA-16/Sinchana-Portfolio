import React from 'react';
import { BookOpen, Code2, Palette, PenTool, Sparkles } from 'lucide-react';
import { aboutMeData } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import SectionHeader from './SectionHeader';

const HOBBY_ICONS = {
  code: Code2,
  sparkles: Sparkles,
  palette: Palette,
  book: BookOpen,
  pen: PenTool,
};

export default function About() {
  const [ref, isVisible] = useScrollReveal();

  return (
    <section id="about" className="section section-alt">
      <div className="container">
        <SectionHeader
          eyebrow="About Me"
          title="Getting to Know Me"
          subtitle="My academic journey, curiosity for technology, and what inspires me as an engineering student."
        />

        <div ref={ref} className={`about-grid reveal ${isVisible ? 'visible' : ''}`}>
          <article className="card about-story">
            <h3>{aboutMeData.heading}</h3>
            {aboutMeData.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </article>

          <aside className="about-side">
            <div className="facts-grid">
              {aboutMeData.quickFacts.map((fact) => (
                <div key={fact.label} className="fact-box">
                  <div className="fact-label">{fact.label}</div>
                  <div className="fact-value">{fact.value}</div>
                </div>
              ))}
            </div>

            <div className="card hobbies-card">
              <h4>Hobbies &amp; Personal Interests</h4>
              <div className="hobby-tags">
                {aboutMeData.hobbiesAndInterests.map((hobby) => {
                  const Icon = HOBBY_ICONS[hobby.icon] || Sparkles;
                  return (
                    <span key={hobby.label} className="hobby-tag">
                      <Icon size={15} style={{ color: 'var(--accent-lavender)' }} />
                      {hobby.label}
                    </span>
                  );
                })}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
