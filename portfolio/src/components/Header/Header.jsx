import { profile } from "../../data/portfolio";
import styles from "./Header.module.css";

const navItems = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Contacts", href: "#contact" },
];

/**
 * Site name on the left, section links on the right.
 *
 * It floats over the top of the hero, which is why its links turn white on
 * wide screens, where they sit on top of the burgundy blob.
 */
function Header() {
  return (
    <header className={styles.header}>
      <a href="#top" className={styles.name}>
        {profile.name}
      </a>
      <nav aria-label="Main">
        <ul className={styles.list}>
          {navItems.map((item) => (
            <li key={item.href}>
              <a href={item.href} className={styles.link}>
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

export default Header;
