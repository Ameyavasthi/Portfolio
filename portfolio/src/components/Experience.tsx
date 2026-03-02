const Experience = () => {
  const experiences = [
    {
      role: 'Java Developer Intern',
      company: 'AB Infotech Solutions',
      duties: [
        'Developed and debugged Java modules',
        'Improved code efficiency',
        'Worked in Agile environment'
      ]
    },
    {
      role: 'Business Development Executive',
      company: 'HTK Network',
      duties: [
        'Lead generation & CRM support',
        'Campaign coordination',
        'Structured sales follow-ups'
      ]
    }
  ];

  return (
    <section id="experience" className="section">
      <div className="container">
        <h2 className="section-title">
          <span>&lt;</span>Experience <span>/&gt;</span>
        </h2>
        <div className="timeline">
          {experiences.map((exp, idx) => (
            <div key={idx} className="timeline-item">
              <h3 className="timeline-title">{exp.role}</h3>
              <p className="timeline-company">@ {exp.company}</p>
              <ul className="timeline-desc">
                {exp.duties.map((duty, dIdx) => (
                  <li key={dIdx}>{duty}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
