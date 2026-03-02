import { Mail, Github, Linkedin } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="section">
      <div className="container contact-container">
        <h2 className="section-title">
          <span>&lt;</span> Get In Touch <span>/&gt;</span>
        </h2>
        <p className="contact-text">
          I'm currently looking for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
        </p>
        
        <div className="contact-links">
          <a href="mailto:ameyavasthi@gmail.com" className="glow-btn-solid contact-btn">
            <Mail size={20} />
            <span>Email Me</span>
          </a>
          <a href="https://github.com/Ameyavasthi" target="_blank" rel="noopener noreferrer" className="glow-btn contact-btn">
            <Github size={20} />
            <span>GitHub</span>
          </a>
          <a href="https://www.linkedin.com/in/amey-avasthi-700745257" target="_blank" rel="noopener noreferrer" className="glow-btn contact-btn">
            <Linkedin size={20} />
            <span>LinkedIn</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
