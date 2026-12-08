import React from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function SectionHeader({ eyebrow, title, subtitle }) {
  const [ref, isVisible] = useScrollReveal();

  return (
    <div ref={ref} className={`section-header reveal ${isVisible ? 'visible' : ''}`}>
      {eyebrow && <span className="section-eyebrow">{eyebrow}</span>}
      <h2 className="section-title">{title}</h2>
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
    </div>
  );
}
