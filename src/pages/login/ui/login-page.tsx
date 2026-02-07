"use client";

import { useLoginForm, LoginForm } from "@/features/auth";
import styles from "./login-page.module.scss";

export function LoginPage() {
  const formProps = useLoginForm();

  return (
    <div className={styles.container}>
      <LoginForm {...formProps} />
    </div>
  );
}
