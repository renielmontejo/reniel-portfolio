import Link from "next/link";
import Icon from "@/components/Icon/Icon";
import { profile } from "@/content/site";
import styles from "./ProfileSidebar.module.css";

export default function ProfileSidebar() {
  return (
    <aside className={styles.sidebar} aria-label="Profile">
      <div className={styles.identity}>
        <div
          className={styles.photo}
          role="img"
          aria-label="Profile photo placeholder"
        >
          <Icon name="user" size={20} />
          <span className={styles.photoLabel}>Profile photo</span>
        </div>
        <div className={styles.details}>
          <p className={styles.name}>{profile.name}</p>
          <p>{profile.title}</p>
          <p className={styles.location}>
            <Icon name="pin" size={14} />
            {profile.location}
          </p>
          <p className={styles.role}>Currently: {profile.currentRole}</p>
        </div>
      </div>
      <div className={styles.actions}>
        <Link
          className={`${styles.button} ${styles.primary}`}
          href="/services#contact"
        >
          <Icon name="mail" />
          Contact me
        </Link>
        <Link
          className={`${styles.button} ${styles.secondary}`}
          href="/services"
        >
          <Icon name="briefcase" />
          My services
        </Link>
      </div>
    </aside>
  );
}
