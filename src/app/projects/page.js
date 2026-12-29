import styles from "../page.module.css";

export const metadata = {
  title: "Projects",
  description: "Projects by Reniel Montejo, software developer.",
};

export default function ProjectsPage() {
  return (
    <>
      <h1>All Projects</h1>
      <p className={styles.intro}>[Project list]</p>
    </>
  );
}
