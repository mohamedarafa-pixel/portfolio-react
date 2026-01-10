import styles from "./projects.module.css";

function Projects() {
  const projects = [
    {   
      title: "React Todo Dashboard",
      description: "A todo dashboard application built with React and Node.js.",
      tech: "React, Node.js",
      github: "https://github.com/chouxchafi22/caw-labs/tree/main/lab-3-todo-dashboard",
    },
    {   
      title: "website",
      description: "simple website using html css and javascript",
      tech: "HTML, CSS, JavaScript",
      github: "https://github.com/mohamedarafa-pixel/portfolio-website"
    }
  ];
    return (
      <section id="projects" className={styles.section}>
        <h2 className={styles.title}>My Projects</h2>
        <div className={styles.grid}>
        {projects.map((project, index) => (
          <div className={styles.card} key={index}>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <p>Technologies: {project.tech}</p>
            <a href={project.github} target="_blank" rel="noopener noreferrer">
                View on GitHub
            </a>
            </div>
        ))}</div>
      </section>
    );
}

export default Projects;