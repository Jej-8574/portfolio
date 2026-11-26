function Skills() {
  return (
    <section id="skills" className="section container">
      <h2>Compétences</h2>
      <div className="grid skills-grid">
        <article className="card">
          <h3>Techniques</h3>
          <ul>
            <li>HTML5</li>
            <li>CSS3 (Flexbox, Grid, Responsive)</li>
            <li>JavaScript</li>
            <li>Git & GitHub</li>
            <li>SEO (balises meta, structure sémantique)</li>
            <li>Accessibilité (Lighthouse + WaveWeb)</li>
            <li>React.js (Hooks, composants, state)</li>
          </ul>
        </article>
        <article className="card">
          <h3>Soft skills</h3>
          <ul>
            <li>Organisation</li>
            <li>Autonomie</li>
            <li>Travail en équipe</li>
            <li>Communication</li>
            <li>Rigueur</li>
            <li>Adaptabilité</li>
          </ul>
        </article>
      </div>
    </section>
  );
}

export default Skills;
