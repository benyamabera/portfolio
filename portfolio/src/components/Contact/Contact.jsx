import { links } from "../../data/portfolio";
import styles from "./Contact.module.css";

// Text in [square brackets] is an unfinished placeholder from portfolio.js.
const isPlaceholder = (value) => !value || value.includes("[");

// "https://github.com/name" is shown as "github.com/name".
const displayUrl = (url) => url.replace(/^https?:\/\//, "");

const contactItems = [
  {
    label: "Email",
    text: links.email,
    href: `mailto:${links.email}`,
    external: false,
  },
  {
    label: "GitHub",
    text: displayUrl(links.github),
    href: links.github,
    external: true,
  },
  {
    label: "LinkedIn",
    text: displayUrl(links.linkedin),
    href: links.linkedin,
    external: true,
  },
];

/**
 * Email, GitHub and LinkedIn. A contact that is still a placeholder shows as
 * plain text, so it never becomes a broken link, and you can still see what is missing.
 */
function Contact() {
  return (
    <section
      id="contact"
      className={styles.section}
      aria-labelledby="contact-title"
    >
      <h2 id="contact-title" className={styles.title}>
        Contacts
      </h2>

      <ul className={styles.list}>
        {contactItems.map((item) => (
          <li key={item.label} className={styles.item}>
            <span className={styles.label}>{item.label}</span>
            {isPlaceholder(item.href) ? (
              <span className={styles.placeholder}>{item.text}</span>
            ) : (
              <a
                href={item.href}
                target={item.external ? "_blank" : undefined}
                rel={item.external ? "noopener noreferrer" : undefined}
              >
                {item.text}
              </a>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}

export default Contact;
