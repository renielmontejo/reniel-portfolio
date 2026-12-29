"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./MainNav.module.css";

const links = [
  { href: "/", label: "Overview" },
  { href: "/about", label: "About" },
  { href: "/experience", label: "Experience" },
  { href: "/projects", label: "Projects" },
  { href: "/services", label: "Services" },
];

// Nested paths such as /projects/example keep their parent link active.
function isActive(pathname, href) {
  return pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));
}

export default function MainNav() {
  const pathname = usePathname();

  return (
    <nav className={styles.nav} aria-label="Main">
      <ul className={styles.list}>
        {links.map(({ href, label }) => (
          <li key={href}>
            <Link
              className={styles.link}
              href={href}
              aria-current={isActive(pathname, href) ? "page" : undefined}
            >
              <span className={styles.label}>{label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
