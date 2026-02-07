"use client";

import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "./store";
import { loginApi } from "../api/login";

const MIN_LENGTH = 3;

export function useLoginForm() {
  const router = useRouter();
  const setAuth = useAuthStore((s) => s.setAuth);

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const validate = useCallback((): boolean => {
    const trimmedUsername = username.trim();
    const trimmedPassword = password.trim();

    if (!trimmedUsername || trimmedUsername.length < MIN_LENGTH) {
      setError(`Username must be at least ${MIN_LENGTH} characters`);
      return false;
    }

    if (!trimmedPassword || trimmedPassword.length < MIN_LENGTH) {
      setError(`Password must be at least ${MIN_LENGTH} characters`);
      return false;
    }

    return true;
  }, [username, password]);

  const handleSubmit = useCallback(
    async (e: React.SubmitEvent<HTMLFormElement>) => {
      e.preventDefault();
      setError(null);

      if (!validate()) return;

      try {
        setLoading(true);
        const response = await loginApi.login({
          username: username.trim(),
          password: password.trim(),
        });

        const token = response.accessToken ?? response.token ?? "";
        setAuth(
          {
            id: response.id,
            username: response.username,
            email: response.email,
            firstName: response.firstName,
            lastName: response.lastName,
            image: response.image,
          },
          token
        );

        router.push("/");
      } catch (err: unknown) {
        const message =
          err && typeof err === "object" && "response" in err
            ? (err.response as { data?: { message?: string } })?.data?.message
            : null;
        setError(message ?? "Invalid username or password. Please try again.");
      } finally {
        setLoading(false);
      }
    },
    [username, password, validate, setAuth, router]
  );

  return {
    username,
    setUsername,
    password,
    setPassword,
    error,
    loading,
    onSubmit: handleSubmit,
    minLength: MIN_LENGTH,
  };
}
