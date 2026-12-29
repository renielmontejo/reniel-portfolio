import Link from "next/link";
import styles from "./page.module.css";

export const metadata = {
  title: { absolute: "Page not found | Reniel Montejo" },
  description: "This page does not exist.",
};

export default function NotFound() {
  return (
    <>
      <h1>Page not found</h1>
      <p className={styles.intro}>{"The page you're looking for wasn't found."}</p>
      <ul className={styles.links}>
        <li>
          <Link className={styles.link} href="/">
            Overview
          </Link>
        </li>
        <li>
          <Link className={styles.link} href="/projects">
            Projects
          </Link>
        </li>
      </ul>
    </>
  );
}
