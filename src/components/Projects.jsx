import React from 'react';
import { projectsData } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import ProjectCard from './ProjectCard';
import SectionHeader from './SectionHeader';

export default function Projects() {
  const [ref, isVisible] = useScrollReveal();

  return (
    <section id="projects" className="section">
      <div className="container">
        <SectionHeader
          eyebrow="My Projects"
          title="Things I've Built & Explored"
          subtitle="Hands-on projects created while learning web development, interactive interfaces, and practical AI applications."
        />

        <div ref={ref} className={`projects-grid reveal ${isVisible ? 'visible' : ''}`}>
          {projectsData.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
