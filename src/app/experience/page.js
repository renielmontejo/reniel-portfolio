import styles from "../page.module.css";

export const metadata = {
  title: "Experience",
  description: "Work experience of Reniel Montejo, software developer.",
};

export default function ExperiencePage() {
  return (
    <>
      <h1>Experience</h1>
      <p className={styles.intro}>[Work history]</p>
    </>
  );
}
