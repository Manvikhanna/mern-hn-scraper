"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import AuthForm from "@/components/AuthForm";
import { useAuth } from "@/context/AuthContext";

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();
  const [error, setError] = useState("");

  async function handleLogin(formData) {
    try {
      setError("");
      await login(formData);
      router.push("/");
    } catch (loginError) {
      setError(loginError.message || "Login failed.");
    }
  }

  return (
    <section className="auth-layout">
      <div className="auth-card">
        <p className="eyebrow">Account access</p>
        <h1>Welcome back</h1>
        <p className="auth-copy">Sign in to sync bookmarks across sessions.</p>
        <AuthForm mode="login" onSubmit={handleLogin} error={error} />
        <p className="auth-switch">
          No account yet? <Link href="/register">Create one</Link>
        </p>
      </div>
    </section>
  );
}
