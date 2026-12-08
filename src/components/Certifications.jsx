import React from 'react';
import { certificationsData } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import CertificationCard from './CertificationCard';
import SectionHeader from './SectionHeader';

export default function Certifications() {
  const [ref, isVisible] = useScrollReveal();

  return (
    <section id="certifications" className="section section-alt">
      <div className="container">
        <SectionHeader
          eyebrow="Certifications"
          title="Courses & Verified Learning"
          subtitle="Structured programs and certifications that complement my Computer Science Engineering coursework."
        />

        <div ref={ref} className={`certs-grid reveal ${isVisible ? 'visible' : ''}`}>
          {certificationsData.map((cert) => (
            <CertificationCard key={cert.id} cert={cert} />
          ))}
        </div>
      </div>
    </section>
  );
}
