import { Link } from 'react-router-dom';
import './Home.css';

function Home() {
  return (
    <div className="home-container">
      <div className="hero-section">
        <h1 className="hero-title">Hi, I'm Joshua Emman</h1>
        <p className="hero-subtitle">Backend Developer | CyberSecurity Practitioner | Problem Solver</p>
        <p className="hero-description">
          I build modern web applications with clean code and user-friendly interfaces. 
          Passionate about creating solutions that make a difference.
        </p>
        <Link to="/projects" className="cta-button">
          View My Projects
        </Link>
      </div>
    </div>
  );
}

export default Home;
