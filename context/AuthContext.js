"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { apiRequest } from "@/lib/clientApi";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState("");
  const [user, setUser] = useState(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const storedToken = window.localStorage.getItem("token");
    const storedUser = window.localStorage.getItem("user");

    if (storedToken) {
      setToken(storedToken);
    }

    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }

    setIsReady(true);
  }, []);

  async function register(payload) {
    const response = await apiRequest("/api/auth/register", {
      method: "POST",
      body: JSON.stringify(payload)
    });

    persistAuth(response);
  }

  async function login(payload) {
    const response = await apiRequest("/api/auth/login", {
      method: "POST",
      body: JSON.stringify(payload)
    });

    persistAuth(response);
  }

  function persistAuth(response) {
    setToken(response.token);
    setUser(response.user);
    window.localStorage.setItem("token", response.token);
    window.localStorage.setItem("user", JSON.stringify(response.user));
  }

  function logout() {
    setToken("");
    setUser(null);
    window.localStorage.removeItem("token");
    window.localStorage.removeItem("user");
  }

  return (
    <AuthContext.Provider value={{ token, user, isReady, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider.");
  }

  return context;
}
