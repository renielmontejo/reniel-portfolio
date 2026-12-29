import styles from "../page.module.css";

export const metadata = {
  title: "About",
  description: "About Reniel Montejo, software developer.",
};

export default function AboutPage() {
  return (
    <>
      <h1>About Me</h1>
      <p className={styles.intro}>[Short background]</p>
    </>
  );
}
