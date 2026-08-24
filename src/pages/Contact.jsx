import './Contact.css';

function Contact() {
  // Form doesn't actually submit - this is just a placeholder handler
  const handleSubmit = (e) => {
    e.preventDefault();
    alert('This is a demo form. Connect to a backend to enable actual form submission.');
  };

  return (
    <div className="contact-container">
      <h1>Get In Touch</h1>
      <p className="contact-subtitle">
        I'm always open to new opportunities and collaborations. Feel free to reach out!
      </p>

      <div className="contact-content">
        <section className="contact-info">
          <h2>Contact Information</h2>
          <div className="info-item">
            <strong>Email:</strong>
            <a href="mailto:your.email@example.com">joshuaemmanuelbalois@gmail.com</a>
          </div>
          <div className="info-item">
            <strong>GitHub:</strong>
            <a href="https://github.com/yourusername" target="_blank" rel="noopener noreferrer">
            github.com/SHUBARUUU
            </a>
          </div>
          <div className="info-item">
            <strong>Location:</strong>
            <span>Cabuyao City, Philippines</span>
          </div>
        </section>

        <section className="contact-form-section">
          <h2>Send a Message</h2>
          <form onSubmit={handleSubmit} className="contact-form">
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input 
                type="text" 
                id="name" 
                name="name" 
                required 
                placeholder="Your Name"
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input 
                type="email" 
                id="email" 
                name="email" 
                required 
                placeholder="your.email@example.com"
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="subject">Subject</label>
              <input 
                type="text" 
                id="subject" 
                name="subject" 
                required 
                placeholder="What's this about?"
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea 
                id="message" 
                name="message" 
                rows="5" 
                required 
                placeholder="Your message here..."
              ></textarea>
            </div>
            
            <button type="submit" className="submit-button">
              Send Message
            </button>
          </form>
        </section>
      </div>
    </div>
  );
}

export default Contact;
