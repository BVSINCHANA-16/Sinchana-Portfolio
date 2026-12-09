import React from 'react';
import { ExternalLink, FolderGit2, Github } from 'lucide-react';

export default function ProjectCard({ project }) {
  return (
    <article className="card project-card">
      <div className="project-body">
        <div className="project-card-top">
          <div className="skill-icon-box" aria-hidden="true">
            <FolderGit2 size={19} />
          </div>
          <h3>{project.title}</h3>
        </div>

        <p className="project-desc">{project.description}</p>

        <div className="tech-chips" aria-label="Technologies used">
          {project.technologies.map((tech) => (
            <span key={tech} className="tech-chip">
              {tech}
            </span>
          ))}
        </div>

        <div className="project-links">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary btn-sm"
          >
            <Github size={15} />
            GitHub Repo
          </a>
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary btn-sm"
            >
              <ExternalLink size={15} />
              Live Website
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
