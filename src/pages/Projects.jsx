import { Link } from 'react-router-dom';
import projects from '../data/projects';
import './Projects.css';

// Projects component renders all projects from data/projects.js using .map()
// Each project links to its detail page at /projects/:id
function Projects() {
  return (
    <div className="projects-container">
      <h1>My Projects</h1>
      <p className="projects-subtitle">
        Here are some of my recent projects. Click on any project to learn more.
      </p>
      
      <div className="projects-grid">
        {projects.map((project) => (
          <Link 
            to={`/projects/${project.id}`} 
            key={project.id} 
            className="project-card"
          >
            <h2>{project.title}</h2>
            <p className="project-description">{project.description}</p>
            {project.technologies && (
              <div className="technologies">
                {project.technologies.map((tech, index) => (
                  <span key={index} className="tech-tag">{tech}</span>
                ))}
              </div>
            )}
            <span className="view-details">View Details →</span>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Projects;
