import React, { useState } from 'react';
import { Rocket, ExternalLink, ArrowRight, CheckCircle2 } from 'lucide-react';
import { GithubIcon } from './Icons';
import { portfolioData } from '../data/portfolioData';
import ProjectModal from './ProjectModal';

export default function PersonalProjectsSection() {
  const [activeModalProject, setActiveModalProject] = useState(null);
  const personalProjects = portfolioData.personalProjects || [];
  const isSingleFeatured = personalProjects.length === 1;

  return (
    <section id="personal-projects" className="section personal-projects-section">
      <div className="container">
        <div className="section-header">
          <div className="section-tag">
            <Rocket size={14} />
            <span>PERSONAL LABS &amp; OPEN SOURCE</span>
          </div>
          <h2 className="section-title">Personal Projects</h2>
          <p className="section-subtitle">
            Independent tools, offline-first apps, and open-source builds I craft in my spare time to scratch real-world itches.
          </p>
        </div>

        <div className={`personal-projects-grid ${isSingleFeatured ? 'personal-projects-grid--single' : ''}`}>
          {personalProjects.map((project) => (
            <div key={project.id} className="project-card personal-project-card">
              <div className="project-card-header">
                <span className="project-category">{project.categoryLabel}</span>
                <span className="personal-status-badge">
                  <span className="status-dot" style={{ width: '6px', height: '6px' }}></span>
                  {project.badge}
                </span>
              </div>

              <h3 className="project-title">{project.title}</h3>
              <p className="personal-project-subtitle">{project.subtitle}</p>
              <p className="project-desc">{project.description}</p>

              {isSingleFeatured && project.highlights && (
                <ul className="personal-highlights-list">
                  {project.highlights.slice(0, 4).map((item, idx) => (
                    <li key={idx}>
                      <CheckCircle2 size={15} className="personal-highlight-icon" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}

              <div className="project-arch-box">
                <span style={{ color: 'var(--text-muted)' }}>Arch: </span>
                {project.architecture}
              </div>

              <div className="project-tags">
                {project.technologies.map((tech) => (
                  <span key={tech} className="tech-tag">{tech}</span>
                ))}
              </div>

              <div className="project-footer personal-project-footer">
                <button
                  onClick={() => setActiveModalProject(project)}
                  className="btn btn-outline btn-sm"
                  style={{ gap: '0.35rem' }}
                >
                  Architecture Deep Dive <ArrowRight size={14} />
                </button>

                <div className="project-links">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-outline btn-sm"
                      title="View Source on GitHub"
                    >
                      <GithubIcon size={15} /> GitHub
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-primary btn-sm"
                      title="Launch Live App"
                    >
                      Live App <ExternalLink size={14} />
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {activeModalProject && (
        <ProjectModal
          project={activeModalProject}
          onClose={() => setActiveModalProject(null)}
        />
      )}
    </section>
  );
}
