import styles from "./page.module.css";

export const metadata = {
  // The template in layout.js does not apply to a page in the same folder.
  title: { absolute: "Overview | Reniel Montejo" },
  description: "Portfolio of Reniel Montejo, software developer.",
};

export default function OverviewPage() {
  return (
    <>
      <h1>{"I'm Reniel Montejo, a software developer."}</h1>
      <p className={styles.intro}>[Short introduction]</p>
    </>
  );
}
