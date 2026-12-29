import { Inter, JetBrains_Mono } from "next/font/google";
import MainNav from "@/components/MainNav/MainNav";
import ProfileSidebar from "@/components/ProfileSidebar/ProfileSidebar";
import TechnicalProfile from "@/components/TechnicalProfile/TechnicalProfile";
import "./globals.css";
import styles from "./layout.module.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
});

export const metadata = {
  title: {
    template: "%s | Reniel Montejo",
    default: "Reniel Montejo | Software Developer",
  },
  description: "Portfolio of Reniel Montejo, software developer.",
  // Hides the unfinished site from search engines. Remove at launch.
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body>
        <a className={styles.skipLink} href="#main-content">
          Skip to content
        </a>
        <div className={styles.shell}>
          <ProfileSidebar />
          <div className={styles.center}>
            <MainNav />
            <TechnicalProfile collapsible />
            <main className={styles.main} id="main-content" tabIndex={-1}>
              {children}
            </main>
          </div>
          <TechnicalProfile />
        </div>
      </body>
    </html>
  );
}
