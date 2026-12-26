import { projects } from "../../data/portfolio";
import ProjectCard from "./ProjectCard";
import styles from "./Projects.module.css";

/**
 * The projects section: one card per item in the projects array.
 */
function Projects() {
  return (
    <section
      id="projects"
      className={styles.section}
      aria-labelledby="projects-title"
    >
      <h2 id="projects-title" className={styles.title}>
        Projects
      </h2>

      <div className={styles.grid}>
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}

export default Projects;
