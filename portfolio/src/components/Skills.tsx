const Skills = () => {
  const stackCategories = [
    {
      id: 'frontend',
      title: '// Frontend Engineering',
      items: ['React', 'TypeScript', 'Vite', 'Three.js', 'Vanilla CSS']
    },
    {
      id: 'backend',
      title: '// Programming & Backend',
      items: ['Python', 'Java', 'SQL', 'MySQL', 'SQLite']
    },
    {
      id: 'ai-data',
      title: '// AI & Data Systems',
      items: ['OpenCV', 'MobileNetSSD', 'Pandas', 'Matplotlib', 'Power BI', 'Tableau']
    },
    {
      id: 'tools',
      title: '// Tools & Workflow',
      items: ['Git', 'GitHub', 'MySQL Workbench']
    }
  ];

  return (
    <section id="stack" className="section">
      <div className="container">
        <h2 className="section-title">
          <span>&lt;</span>Technical_Stack <span>/&gt;</span>
        </h2>
        <div className="stack-grid">
          {stackCategories.map((category) => (
            <div key={category.id} className="stack-category">
              <h3 className="stack-category-title">{category.title}</h3>
              <ul className="stack-list">
                {category.items.map((item, idx) => (
                  <li key={idx} className="stack-item">{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
