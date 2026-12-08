/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { env } from "../../../config/env.js";
import * as authService from "../../../services/auth.service.js";

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [status, setStatus] = useState(
    env.mode === "real" ? "checking" : "anonymous",
  );
  const [user, setUser] = useState(null);

  useEffect(() => {
    if (env.mode !== "real") return undefined;

    let active = true;
    authService
      .refreshSession()
      .then((session) => {
        if (!active) return;
        setUser(session.user);
        setStatus("authenticated");
      })
      .catch(() => {
        if (!active) return;
        setUser(null);
        setStatus("anonymous");
      });

    return () => {
      active = false;
    };
  }, []);

  const login = async (credentials) => {
    if (env.mode !== "real") {
      throw new Error(
        "El inicio de sesión necesita VITE_API_MODE=real y el backend disponible.",
      );
    }
    const session = await authService.login(credentials);
    setUser(session.user);
    setStatus("authenticated");
    return session;
  };

  const register = async (payload) => {
    if (env.mode !== "real") {
      throw new Error(
        "El registro necesita VITE_API_MODE=real y el backend disponible.",
      );
    }
    const session = await authService.register(payload);
    setUser(session.user);
    setStatus("authenticated");
    return session;
  };

  const logout = async () => {
    try {
      await authService.logout();
    } finally {
      setUser(null);
      setStatus("anonymous");
    }
  };

  const refresh = async () => {
    const session = await authService.refreshSession();
    setUser(session.user);
    setStatus("authenticated");
    return session;
  };

  const value = useMemo(
    () => ({ status, user, login, register, logout, refresh }),
    [status, user],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth debe usarse dentro de AuthProvider.");
  }
  return context;
}
