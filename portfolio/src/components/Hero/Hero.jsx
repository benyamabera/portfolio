import { profile, links } from "../../data/portfolio";
import styles from "./Hero.module.css";

/**
 * The opening section: label, headline, summary, two buttons, and the photo blob.
 *
 * While profile.photo is empty, the blob shows the initials instead.
 */
function Hero() {
  return (
    <section id="top" className={styles.hero}>
      <div className={styles.text}>
        <p className={styles.label}>{profile.label}</p>
        <h1 className={styles.headline}>{profile.headline}</h1>
        <p className={styles.summary}>{profile.summary}</p>

        <div className={styles.actions}>
          <a href="#projects" className={styles.primary}>
            Projects
          </a>
          <a
            href={links.linkedin}
            className={styles.secondary}
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
        </div>
      </div>

      <div className={styles.blob}>
        {profile.photo ? (
          <img
            src={profile.photo}
            alt={`Portrait of ${profile.name}`}
            className={styles.photo}
          />
        ) : (
          <span className={styles.initials} aria-hidden="true">
            {profile.initials}
          </span>
        )}
      </div>
    </section>
  );
}

export default Hero;
