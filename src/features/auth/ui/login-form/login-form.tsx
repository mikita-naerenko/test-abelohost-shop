"use client";

import { Input, Button } from "@/shared/ui";
import styles from "./login-form.module.scss";

export interface LoginFormProps {
  username: string;
  setUsername: (value: string) => void;
  password: string;
  setPassword: (value: string) => void;
  error: string | null;
  loading: boolean;
  onSubmit: (e: React.SubmitEvent<HTMLFormElement>) => void;
  minLength: number;
}

export function LoginForm({
  username,
  setUsername,
  password,
  setPassword,
  error,
  loading,
  onSubmit,
  minLength,
}: LoginFormProps) {
  return (
    <form className={styles.form} onSubmit={onSubmit}>
      <h1 className={styles.title}>Login</h1>

      <Input
        label="Username"
        type="text"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        placeholder="Username"
        minLength={minLength}
        autoComplete="username"
        disabled={loading}
      />

      <Input
        label="Password"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Password"
        minLength={minLength}
        autoComplete="current-password"
        disabled={loading}
      />

      {error && <div className={styles.error}>{error}</div>}

      <Button
        type="submit"
        variant="primary"
        fullWidth
        disabled={loading}
        className={styles.button}
      >
        {loading ? "Logging in..." : "Login"}
      </Button>
    </form>
  );
}
