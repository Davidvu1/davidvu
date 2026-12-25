import React from 'react'
import './Projects.css'
import Project_Data from '../../assets/project_data'

const listFormat = new Intl.ListFormat('en')

const Projects = () => {
  return (
    <section className="projects-section">
      <div className="projects-inner">
        <div className="projects-header">
          <h2>Projects</h2>
          <p className="projects-subtitle">Things I've Built for fun.</p>
        </div>

        <div className="projects-list">
          {Project_Data.map((project) => (
            <article key={project.p_no} className="project">
              <a
                href={project.p_link}
                target="_blank"
                rel="noopener noreferrer"
                className="project-media"
                aria-label={`${project.p_name} on GitHub`}
              >
                <img src={project.p_img} alt={project.p_img_alt} className="project-img" loading="lazy" />
                {project.p_img_hover && (
                  <img src={project.p_img_hover} alt="" className="project-img project-img--hover" loading="lazy" />
                )}
              </a>

              <div className="project-info">
                <h3>{project.p_name}</h3>
                <p className="project-desc">{project.p_desc}</p>
                <p className="project-tech">Built with {listFormat.format(project.tech_stack)}</p>
                <a
                  href={project.p_link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-link"
                >
                  View on GitHub
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
