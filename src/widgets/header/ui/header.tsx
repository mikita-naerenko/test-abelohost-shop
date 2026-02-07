"use client";

import Link from "next/link";
import { useAuthStore } from "@/features/auth";
import { Contacts, Skeleton } from "@/shared/ui";
import LoginIcon from "@/shared/assets/icons/login.svg";
import LogoutIcon from "@/shared/assets/icons/logout.svg";
import styles from "./header.module.scss";

export function Header() {
  const { user, isAuthenticated, logout, _hasHydrated } = useAuthStore();

  return (
    <header className={styles.header}>
      <div className={styles.topBar}>
        <div className={styles.topBarContent}>
          <div className={styles.contactsDesktop}>
            <Contacts layout="row" />
          </div>
          <div className={styles.authDesktop}>
            {!_hasHydrated ? (
              <Skeleton
                width="4.5rem"
                height="1.2em"
                variant="pulse"
              />
            ) : isAuthenticated() && user ? (
              <button
                type="button"
                onClick={logout}
                className={styles.logoutBtn}
              >
                <LogoutIcon className={styles.icon} aria-hidden />
                {user.firstName} {user.lastName}
              </button>
            ) : (
              <Link href="/login" className={styles.loginLink}>
                <LoginIcon className={styles.icon} aria-hidden />
                Login
              </Link>
            )}
          </div>
        </div>
      </div>

      <div className={styles.logoBar}>
        <div className={styles.logoBarContent}>
          <Link href="/" className={styles.logo}>
            Abelohost Shop<span className={styles.logoDot}>.</span>
          </Link>
          <div className={styles.authMobile}>
            {!_hasHydrated ? (
              <Skeleton
                width="4.5rem"
                height="1.2em"
                variant="pulse"
              />
            ) : isAuthenticated() && user ? (
              <button
                type="button"
                onClick={logout}
                className={styles.logoutBtn}
              >
                <LogoutIcon className={styles.icon} aria-hidden />
                {user.firstName} {user.lastName}
              </button>
            ) : (
              <Link href="/login" className={styles.loginLink}>
                <LoginIcon className={styles.icon} aria-hidden />
                Login
              </Link>
            )}
          </div>
          <div className={styles.banner}>
            <span className={styles.bannerFull}>600 × 70</span>
            <span className={styles.bannerCompact}>300 × 70</span>
          </div>
        </div>
      </div>

      <div className={styles.divider} />

      <nav className={styles.navBar}>
        <div className={styles.navContent}>
          <Link href="/" className={styles.navLink}>
            Home
          </Link>
          <span className={styles.navLink}>Hot Deals</span>
          <span className={styles.navLink}>Categories</span>
          <span className={styles.navLink}>Laptops</span>
          <span className={styles.navLink}>Smartphones</span>
          <span className={styles.navLink}>Cameras</span>
          <span className={styles.navLink}>Accessories</span>
        </div>
      </nav>
    </header>
  );
}
