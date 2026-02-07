function Projects() {
  return (
    <section id="projects" className="section">
      <h2>Projects</h2>

      <div className="project-card">
        <h3>Todo App</h3>
        <p>A simple CRUD todo application.</p>
        <p><strong>Tech:</strong> HTML, CSS, JavaScript</p>
        <a href="#">GitHub</a>
      </div>

      <div className="project-card">
        <h3>Login System</h3>
        <p>User authentication system.</p>
        <p><strong>Tech:</strong> Node.js, Express, MongoDB</p>
        <a href="#">GitHub</a>
      </div>
    </section>
  );
}

export default Projects;
