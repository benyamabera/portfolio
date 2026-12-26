import styles from "./Projects.module.css";

// A link only shows once it holds a real address, so placeholders like
// "[link to the repo]" never become broken buttons.
const isUrl = (value) => typeof value === "string" && value.startsWith("http");

/**
 * One project: title, description, what you did, tech, and links.
 *
 * @param {{ project: object }} props - One item from the projects array.
 */
function ProjectCard({ project }) {
  return (
    <article className={styles.card}>
      <h3 className={styles.cardTitle}>{project.title}</h3>
      <p className={styles.description}>{project.description}</p>

      {project.role && <p className={styles.role}>{project.role}</p>}

      <p className={styles.tech}>{project.tech.join(" · ")}</p>

      {(isUrl(project.github) || isUrl(project.live)) && (
        <div className={styles.links}>
          {isUrl(project.live) && (
            <a href={project.live} target="_blank" rel="noopener noreferrer">
              Live demo
            </a>
          )}
          {isUrl(project.github) && (
            <a href={project.github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
          )}
        </div>
      )}
    </article>
  );
}

export default ProjectCard;
