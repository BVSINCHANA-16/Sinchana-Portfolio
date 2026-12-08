import React from 'react';
import {
  Atom,
  Blocks,
  Code2,
  Coffee,
  Cpu,
  Database,
  GitBranch,
  Github,
  HardDrive,
  Laptop,
  Layers,
  Palette,
  Radio,
  Server,
  Sparkles,
  Terminal,
  Wifi,
  Workflow,
} from 'lucide-react';
import { skillCategories } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import SectionHeader from './SectionHeader';

const SKILL_ICONS = {
  coffee: Coffee,
  terminal: Terminal,
  cpu: Cpu,
  code: Code2,
  palette: Palette,
  sparkles: Sparkles,
  atom: Atom,
  server: Server,
  workflow: Workflow,
  database: Database,
  layers: Layers,
  blocks: Blocks,
  harddrive: HardDrive,
  wifi: Wifi,
  circuit: Radio,
  gitbranch: GitBranch,
  github: Github,
  vscode: Laptop,
};

export default function Skills() {
  const [ref, isVisible] = useScrollReveal();

  return (
    <section id="skills" className="section section-alt">
      <div className="container">
        <SectionHeader
          eyebrow="Technical Skills"
          title="Technologies & Concepts I've Explored"
          subtitle="Takeaways of the programming languages, web tools, databases, and core CS fundamentals I have learned and am continuing to build upon."
        />

        <div ref={ref} className={`skills-grid reveal ${isVisible ? 'visible' : ''}`}>
          {skillCategories.map((category) => (
            <article key={category.id} className="card skill-category-card">
              <div className="skill-cat-header">
                <h3>{category.title}</h3>
                <p>{category.subtitle}</p>
              </div>

              <div className="skill-items-list">
                {category.skills.map((skill) => {
                  const Icon = SKILL_ICONS[skill.iconKey] || Code2;
                  return (
                    <div
                      key={skill.name}
                      className="skill-pill-card"
                      data-accent={category.accent}
                    >
                      <div className="skill-icon-box" aria-hidden="true">
                        <Icon size={18} />
                      </div>
                      <div>
                        <div className="skill-name">{skill.name}</div>
                        <div className="skill-tag">{skill.tag}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
