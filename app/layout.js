import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";
import Navbar from "@/components/Navbar";

export const metadata = {
  title: "HackerNews Hub",
  description: "Top Hacker News stories with authentication and bookmarks."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
          <div className="app-shell">
            <Navbar />
            <main className="page-shell">{children}</main>
          </div>
        </AuthProvider>
      </body>
    </html>
  );
}
