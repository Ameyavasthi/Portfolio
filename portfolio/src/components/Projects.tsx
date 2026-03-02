import { ExternalLink, Github } from 'lucide-react';

const Projects = () => {
  const projectData = [
    {
      title: '3D Bike Launch Website',
      description: 'Multi-page React application with category-based routing and 3D hero integration.',
      tech: ['React', 'TypeScript', 'Three.js'],
      live: 'https://ameyavasthi.github.io/3d-bike-launch/',
      github: 'https://github.com/Ameyavasthi/3d-bike-launch'
    },
    {
      title: 'Harmful Animal Detection System',
      description: 'Real-time object detection system achieving 85% detection accuracy.',
      tech: ['Python', 'OpenCV', 'MobileNetSSD']
    },
    {
      title: 'Employee Management System',
      description: 'CRUD-based human resources system featuring structured relational database modeling.',
      tech: ['Java', 'MySQL']
    },
    {
      title: 'E-commerce Website',
      description: 'Production-ready e-commerce platform with product listing and secure payment integration gateways.',
      tech: ['WordPress', 'WooCommerce']
    }
  ];

  return (
    <section id="projects" className="section">
      <div className="container">
        <h2 className="section-title">
          <span>&lt;</span>Projects <span>/&gt;</span>
        </h2>
        <div className="projects-grid">
          {projectData.map((project, idx) => (
            <div key={idx} className="project-card">
              <h3 className="project-title">{project.title}</h3>
              <p className="project-description">{project.description}</p>
              <div className="project-tech">
                {project.tech.map((tech, tIdx) => (
                  <span key={tIdx} className="tech-tag-simple">{tech}</span>
                ))}
              </div>
              
              <div className="project-actions">
                {project.live && (
                  <a href={project.live} target="_blank" rel="noopener noreferrer" className="tech-btn tech-btn-primary">
                    Live Demo <ExternalLink size={14} />
                  </a>
                )}
                {project.github && (
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className="tech-btn">
                    Repository <Github size={14} />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
