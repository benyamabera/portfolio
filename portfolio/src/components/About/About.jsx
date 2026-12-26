import { about } from "../../data/portfolio";
import styles from "./About.module.css";

/**
 * A short introduction, followed by skills grouped by area.
 */
function About() {
  return (
    <section
      id="about"
      className={styles.section}
      aria-labelledby="about-title"
    >
      <h2 id="about-title" className={styles.title}>
        About me
      </h2>

      {about.paragraphs.map((paragraph) => (
        <p key={paragraph} className={styles.paragraph}>
          {paragraph}
        </p>
      ))}

      <dl className={styles.skills}>
        {about.skills.map((skill) => (
          <div key={skill.group} className={styles.row}>
            <dt className={styles.group}>{skill.group}</dt>
            <dd className={styles.items}>{skill.items.join(", ")}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export default About;
