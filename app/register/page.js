"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import AuthForm from "@/components/AuthForm";
import { useAuth } from "@/context/AuthContext";

export default function RegisterPage() {
  const router = useRouter();
  const { register } = useAuth();
  const [error, setError] = useState("");

  async function handleRegister(formData) {
    try {
      setError("");
      await register(formData);
      router.push("/");
    } catch (registerError) {
      setError(registerError.message || "Registration failed.");
    }
  }

  return (
    <section className="auth-layout">
      <div className="auth-card">
        <p className="eyebrow">New account</p>
        <h1>Create your profile</h1>
        <p className="auth-copy">Register once, then bookmark stories from any session.</p>
        <AuthForm mode="register" onSubmit={handleRegister} error={error} />
        <p className="auth-switch">
          Already registered? <Link href="/login">Sign in</Link>
        </p>
      </div>
    </section>
  );
}
