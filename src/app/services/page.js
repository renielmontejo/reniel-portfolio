import styles from "../page.module.css";

export const metadata = {
  title: "Services",
  description: "Services offered by Reniel Montejo, software developer.",
};

export default function ServicesPage() {
  return (
    <>
      <h1>My Services</h1>
      <p className={styles.intro}>[Service list]</p>
      <section className={styles.contact} id="contact">
        <h2 className={styles.contactTitle}>Start a project</h2>
        <p className={styles.intro}>[Contact details]</p>
      </section>
    </>
  );
}
