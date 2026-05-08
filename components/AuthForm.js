"use client";

import { useState } from "react";

const INITIAL_STATE = {
  name: "",
  email: "",
  password: ""
};

export default function AuthForm({ mode, onSubmit, error }) {
  const [formData, setFormData] = useState(INITIAL_STATE);
  const isRegister = mode === "register";

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((currentData) => ({
      ...currentData,
      [name]: value
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    const payload = isRegister ? formData : { email: formData.email, password: formData.password };
    await onSubmit(payload);
  }

  return (
    <form className="auth-form" onSubmit={handleSubmit}>
      {isRegister ? (
        <div className="field">
          <label htmlFor="name">Name</label>
          <input id="name" name="name" value={formData.name} onChange={handleChange} required />
        </div>
      ) : null}

      <div className="field">
        <label htmlFor="email">Email</label>
        <input
          id="email"
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          required
        />
      </div>

      <div className="field">
        <label htmlFor="password">Password</label>
        <input
          id="password"
          name="password"
          type="password"
          minLength="6"
          value={formData.password}
          onChange={handleChange}
          required
        />
      </div>

      {error ? <p className="status-card error">{error}</p> : null}

      <button type="submit" className="button">
        {isRegister ? "Create account" : "Sign in"}
      </button>
    </form>
  );
}
