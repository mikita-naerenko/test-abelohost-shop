"use client";

import { useEffect } from "react";
import { Header } from "@/widgets/header";
import { Footer } from "@/widgets/footer";
import { useAuthStore } from "@/features/auth";
import styles from "./providers.module.scss";

interface ProvidersProps {
  children: React.ReactNode;
}

export function Providers({ children }: ProvidersProps) {
  useEffect(() => {
    useAuthStore.persist.rehydrate();
  }, []);

  return (
    <div className={styles.layout}>
      <Header />
      <main className={styles.main}>{children}</main>
      <Footer />
    </div>
  );
}
