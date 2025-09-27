import React, { useState, useEffect } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  Navigate,
  useLocation,
} from "react-router-dom";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Contacts from "./pages/Contact";


function RequireAuth({ children }) {
  const token = localStorage.getItem("token");
  const location = useLocation();
  if (!token) return <Navigate to="/login" state={{ from: location }} replace />;
  return children;
}

export default function AppWrapper() {
  const [logged, setLogged] = useState(!!localStorage.getItem("token"));

  useEffect(() => {
    const onStorage = () => setLogged(!!localStorage.getItem("token"));
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const logout = () => {
    localStorage.removeItem("token");
    setLogged(false);
  };

  return (
    <BrowserRouter>
      <div style={{ padding: 12 }}>
        <nav style={{ marginBottom: 12 }}>
          <Link to="/register">Register</Link> | <Link to="/login">Login</Link> |{" "}
          <Link to="/contacts">Contacts</Link>
          {logged && (
            <button onClick={logout} style={{ marginLeft: 8 }}>
              Logout
            </button>
          )}
        </nav>

        <Routes>
          <Route path="/" element={<Navigate to="/contacts" replace />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route
            path="/contacts"
            element={
              <RequireAuth>
                <Contacts />
              </RequireAuth>
            }
          />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
