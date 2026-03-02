import { Mail, Phone, Github, Linkedin, ArrowRight } from 'lucide-react';

const Hero = () => {
  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="hero-section">
      <div className="container hero-container">
        <div className="hero-content">
          <h1 className="hero-title">AMEY<br/>AVASTHI</h1>
          <h2 className="hero-subtitle">DATA ANALYST • AI SYSTEMS • WEB DEVELOPMENT</h2>
          <p className="hero-intro">
            Computer Engineering undergraduate specializing in data-driven systems, AI-integrated solutions, and scalable web applications. Focused on performance, clean architecture, and production-ready development.
          </p>
          <div className="hero-actions">
            <button className="tech-btn tech-btn-primary" onClick={() => scrollTo('projects')}>
              View Projects <ArrowRight size={16} />
            </button>
            <button className="tech-btn" onClick={() => scrollTo('contact')}>
              Contact Me
            </button>
          </div>
          
          <div className="hero-contact">
            <a href="mailto:ameyavasthi@gmail.com" className="hero-contact-item">
              <Mail size={16} /> ameyavasthi@gmail.com
            </a>
            <a href="tel:+919322317482" className="hero-contact-item">
              <Phone size={16} /> +91 9322317482
            </a>
            <a href="https://github.com/Ameyavasthi" target="_blank" rel="noopener noreferrer" className="hero-contact-item">
              <Github size={16} /> github.com/Ameyavasthi
            </a>
            <a href="https://www.linkedin.com/in/amey-avasthi-700745257" target="_blank" rel="noopener noreferrer" className="hero-contact-item">
              <Linkedin size={16} /> linkedin.com/in/amey-avasthi-700745257
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
