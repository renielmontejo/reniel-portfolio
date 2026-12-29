import Link from "next/link";
import Icon from "@/components/Icon/Icon";
import { technicalProfile } from "@/content/site";
import styles from "./TechnicalProfile.module.css";

function Groups() {
  return (
    <div className={styles.groups}>
      {technicalProfile.map(({ title, badges, items, link }) => (
        <section className={styles.group} key={title}>
          <h2 className={styles.title}>{title}</h2>
          <ul className={badges ? styles.badges : styles.items}>
            {items.map((item) => (
              <li className={badges ? styles.badge : undefined} key={item}>
                {item}
              </li>
            ))}
          </ul>
          {link && (
            <Link className={styles.link} href={link.href}>
              {link.label}
            </Link>
          )}
        </section>
      ))}
    </div>
  );
}

/*
 * The layout renders this twice: collapsible for 768px to 1119px, and as a
 * column for every other width. CSS sets display: none on the unused one, which
 * also hides it from keyboards and screen readers. Do not add IDs here.
 */
export default function TechnicalProfile({ collapsible = false }) {
  if (collapsible) {
    return (
      <aside className={styles.collapsible} aria-label="Technical profile">
        <details>
          <summary className={styles.summary}>
            Technical profile
            <Icon name="chevron" />
          </summary>
          <Groups />
        </details>
      </aside>
    );
  }

  return (
    <aside className={styles.column} aria-label="Technical profile">
      <Groups />
    </aside>
  );
}
