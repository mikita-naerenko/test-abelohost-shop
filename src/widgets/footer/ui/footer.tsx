"use client";

import { useAuthStore } from "@/features/auth";
import { Contacts } from "@/shared/ui";
import styles from "./footer.module.scss";

export function Footer() {
  const { user, isAuthenticated, _hasHydrated } = useAuthStore();
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.contactsMobile}>
        <Contacts layout="column" />
      </div>
      <div className={styles.container}>
        {_hasHydrated && isAuthenticated() && user ? (
          <span>
            {currentYear} — Logged as {user.email}
          </span>
        ) : (
          <span>{currentYear}</span>
        )}
      </div>
    </footer>
  );
}
