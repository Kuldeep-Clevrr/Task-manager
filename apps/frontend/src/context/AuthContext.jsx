import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { api, setAuthToken } from "../api/client.js";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(Boolean(localStorage.getItem("projectflow_token")));

  useEffect(() => {
    if (!localStorage.getItem("projectflow_token")) return;

    api
      .me()
      .then((data) => setUser(data.user))
      .catch(() => {
        setAuthToken(null);
        setUser(null);
      })
      .finally(() => setLoading(false));
  }, []);

  async function login(payload) {
    const data = await api.login(payload);
    setAuthToken(data.token);
    setUser(data.user);
  }

  async function signup(payload) {
    const data = await api.signup(payload);
    setAuthToken(data.token);
    setUser(data.user);
  }

  function logout() {
    setAuthToken(null);
    setUser(null);
  }

  const value = useMemo(
    () => ({ user, loading, isAdmin: user?.role === "Admin", login, signup, logout }),
    [user, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used inside AuthProvider");
  return context;
}
