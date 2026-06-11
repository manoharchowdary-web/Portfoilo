function Skills() {
  const skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "Python",
    "Flask",
    "SQL",
    "DSA"
  ];

  return (
    <section id="skills" className="card">
      <h2>Skills</h2>

      <div className="skills-grid">
        {skills.map((skill, index) => (
          <span key={index} className="skill">
            {skill}
          </span>
        ))}
      </div>
    </section>
  );
}

export default Skills;