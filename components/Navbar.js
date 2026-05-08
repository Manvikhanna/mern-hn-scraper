"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

export default function Navbar() {
  const pathname = usePathname();
  const { token, user, logout, isReady } = useAuth();

  return (
    <header className="nav-bar">
      <div className="nav-inner">
        <Link href="/" className="brand">
          <span className="brand-mark">MERN assignment</span>
          <span className="brand-name">HackerNews Hub</span>
        </Link>

        <nav className="nav-links">
          <Link className="nav-link" href="/">
            Stories
          </Link>
          <Link className="nav-link" href="/bookmarks">
            Bookmarks
          </Link>
        </nav>

        <div className="nav-actions">
          {isReady && token ? (
            <>
              <span className="nav-link">{user?.name || user?.email}</span>
              <button type="button" className="button-ghost" onClick={logout}>
                Logout
              </button>
            </>
          ) : pathname === "/login" ? (
            <Link className="button-ghost" href="/register">
              Register
            </Link>
          ) : (
            <Link className="button" href="/login">
              Login
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
