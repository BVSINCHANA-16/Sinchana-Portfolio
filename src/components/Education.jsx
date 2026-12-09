import React from 'react';
import { GraduationCap, MapPin } from 'lucide-react';
import { educationData, personalInfo } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import SectionHeader from './SectionHeader';

export default function Education() {
  const [ref, isVisible] = useScrollReveal();
  const { cgpaHighlight, timeline, semesterRecords } = educationData;

  return (
    <section id="education" className="section">
      <div className="container">
        <SectionHeader
          eyebrow="Education"
          title="Academic Journey"
          subtitle={
            <>
              Building strong Computer Science fundamentals at{' '}
              <a className="institution-link" href={personalInfo.collegeUrl} target="_blank" rel="noopener noreferrer">
                Rao Bahadur Y Mahabaleswarappa Engineering College
              </a>
              , Ballari.
            </>
          }
        />

        <div ref={ref} className={`education-layout reveal ${isVisible ? 'visible' : ''}`}>
          {/* Highlighted Academic Performance Card */}
          <aside className="cgpa-highlight-card">
            <div>
              <span className="cgpa-badge">
                <GraduationCap size={15} style={{ marginRight: '0.35rem' }} />
                Academic Performance
              </span>
              <h3 style={{ marginTop: '0.9rem', marginBottom: '0.45rem', fontSize: '1.35rem' }}>
                {cgpaHighlight.label}
              </h3>
              <div className="cgpa-score-row">
                <span className="cgpa-big">{cgpaHighlight.score}</span>
                <span className="cgpa-scale">/ {cgpaHighlight.scale}</span>
              </div>
              <p style={{ fontSize: '0.92rem', opacity: 0.92, marginTop: '0.35rem', fontWeight: 600 }}>
                {cgpaHighlight.period}
              </p>
              <p style={{ fontSize: '0.88rem', opacity: 0.85, marginTop: '0.6rem' }}>
                {cgpaHighlight.note}
              </p>
            </div>

            <div className="semester-list" aria-label="Semester-wise CGPA tracker">
              {semesterRecords.map((rec) => (
                <div key={rec.semester} className="semester-item">
                  <span>{rec.semester}</span>
                  <strong>{rec.cgpa}</strong>
                </div>
              ))}
            </div>
          </aside>

          {/* Academic timeline */}
          <div>
            <div className="timeline">
              {timeline.map((item) => (
                <article key={item.id} className="card timeline-item">
                  <span className="timeline-dot" aria-hidden="true" />
                  <div className="timeline-meta">
                    <span className="timeline-period">{item.period}</span>
                    <span className="timeline-status">{item.status}</span>
                  </div>
                  <h3>{item.degree}</h3>
                  <p className="timeline-school">
                    <a className="institution-link" href={item.institutionUrl} target="_blank" rel="noopener noreferrer">
                      {item.institution}
                    </a>
                  </p>
                  <p className="timeline-location">
                    <MapPin size={14} />
                    <span>{item.location}</span>
                  </p>
                  <ul className="timeline-highlights">
                    {item.highlights.map((hl, idx) => (
                      <li key={idx}>{hl}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
