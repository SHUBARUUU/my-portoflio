import './About.css';

function About() {
  return (
    <div className="about-container">
      <h1>About Me</h1>
      
      <section className="about-section">
        <h2>Biography</h2>
        <p>
          I'm an aspiring developer that would pursue backend developer or cybersecurity. 
          Programs with an aesthetic overview fascinates me and excites me. Someday my code will reach a lot of people and help them.
          That is my dream.
        </p>
      </section>

      <section className="about-section">
        <h2>Skills</h2>
        <div className="skills-grid">
          <div className="skill-category">
            <h3>Frontend</h3>
            <ul>
              <li>React / React Router</li>
              <li>JavaScript (ES6+)</li>
              <li>HTML5 & CSS3</li>
              <li>Responsive Design</li>
            </ul>
          </div>
          <div className="skill-category">
            <h3>Backend</h3>
            <ul>
              <li>Node.js</li>
              <li>Express.js</li>
              <li>RESTful APIs</li>
              <li>MongoDB / SQL</li>
            </ul>
          </div>
          <div className="skill-category">
            <h3>Tools & Others</h3>
            <ul>
              <li>Git / GitHub</li>
              <li>Vite / Webpack</li>
              <li>VS Code</li>
              <li>Vercel / Netlify</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="about-section">
        <h2>Education</h2>
        <div className="education-item">
          <h3>Bachelor of Science in Computer Science</h3>
          <p className="institution">University of Cabuyao</p>
          <p className="date">2024 - 2028</p>
          <p>Joined a Hackathon</p>
        </div>
      </section>
    </div>
  );
}

export default About;
