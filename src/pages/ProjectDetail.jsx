import { useParams, Link } from 'react-router-dom';
import projects from '../data/projects';
import './ProjectDetail.css';

// ProjectDetail reads the id from the URL using useParams()
// IMPORTANT: useParams() returns id as a STRING, but projects.js has NUMERIC ids
// Must convert for comparison: String(project.id) === id OR project.id === Number(id)
function ProjectDetail() {
  const { id } = useParams();
  
  // Find the project by converting id to number for comparison
  // This is necessary because useParams() always returns strings
  const project = projects.find(p => p.id === Number(id));

  // If no matching project found, show friendly error message
  if (!project) {
    return (
      <div className="project-detail-container">
        <div className="not-found-message">
          <h1>Project Not Found</h1>
          <p>Sorry, the project you're looking for doesn't exist.</p>
          <Link to="/projects" className="back-button">
            ← Back to Projects
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="project-detail-container">
      <Link to="/projects" className="back-button">
        ← Back to Projects
      </Link>
      
      <div className="project-detail">
        <h1>{project.title}</h1>
        
        <div className="project-content">
          <section className="detail-section">
            <h2>Description</h2>
            <p>{project.description}</p>
          </section>

          {project.technologies && (
            <section className="detail-section">
              <h2>Technologies Used</h2>
              <div className="technologies">
                {project.technologies.map((tech, index) => (
                  <span key={index} className="tech-tag">{tech}</span>
                ))}
              </div>
            </section>
          )}

          <section className="detail-section">
            <h2>Project Link</h2>
            <a 
              href={project.link} 
              target="_blank" 
              rel="noopener noreferrer"
              className="project-link"
            >
              View on GitHub →
            </a>
          </section>
        </div>
      </div>
    </div>
  );
}

export default ProjectDetail;
