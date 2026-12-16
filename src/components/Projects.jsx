
export default function Projects() {
  const projects = [
    {
      title: "Deloitte – Data Analytics Job Simulation",
      description:
        "Completed practical tasks in Data Analysis and Forensic Technology through the Deloitte Job Simulation on Forage.",
      tech: ["Tableau", "Data Analysis", "Forensic Technology"],
      category: "Job Simulation",
    },
    {
      title: "SkillBridge – Wadhwani",
      description:
        "A project developed as part of the Wadhwani learning experience.",
      tech: ["SkillBridge", "Wadhwani"],
      category: "Development Project",
    },
  ];

  return (
    <section id="projects" data-section="projects">
      <h2>Projects</h2>

      <div className="grid">
        {projects.map((p) => (
          <div className="card" key={p.title}>
            <h3>{p.title}</h3>
            <p>{p.description}</p>

            <div className="tags">
              {p.tech.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>

            <p>{p.category}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
