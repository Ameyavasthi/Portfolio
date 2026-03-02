import { Award } from 'lucide-react';

const Certifications = () => {
  const certs = [
    'Deloitte Data Analytics Simulation',
    'Quantium Data Analytics Simulation',
    'IBM SQL Certification',
    'IBM Generative AI Course',
    'IIT Bombay Java Training'
  ];

  return (
    <section id="certifications" className="section">
      <div className="container">
        <h2 className="section-title">
          <span>&lt;</span>Certifications <span>/&gt;</span>
        </h2>
        <ul className="cert-list">
          {certs.map((cert, idx) => (
            <li key={idx} className="cert-item">
              <Award size={20} color="var(--accent-color)" />
              {cert}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Certifications;
