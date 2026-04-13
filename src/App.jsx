import { useState } from "react";
import Login from "./auth/Login";
import Register from "./auth/Register";
import AdminLayout from "./layout/Adminlayout";
import Home from "./user/Home";

function getLoggedIn() {
  try {
    const raw = localStorage.getItem("MYCAFE_logged_in");
    return raw ? JSON.parse(raw) : null;
  } catch { return null; }
}

export default function App() {
  const [page, setPage] = useState(() => {
    const loggedIn = getLoggedIn();
    return loggedIn ? "admin" : "login";
  });

  const handleLogin = (user) => {
    setPage("admin");
  };

  const handleLogout = () => {
    localStorage.removeItem("MYCAFE_logged_in");
    setPage("login");
  };

  if (page === "login") {
    return (
      <Login
        onLogin={handleLogin}
        onGoRegister={() => setPage("register")}
      />
    );
  }

  if (page === "register") {
    return (
      <Register
        onGoLogin={() => setPage("login")}
        onRegisterSuccess={() => setPage("login")}
      />
    );
  }

  if (page === "admin") {
    return <AdminLayout onLogout={handleLogout} />;
  }

  // Halaman Home hanya bisa diakses langsung via URL (untuk customer QR scan)
  // Di project nyata ini akan dihandle oleh router seperti react-router-dom
  return <Home />;
}