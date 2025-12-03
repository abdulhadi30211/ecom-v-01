import React, { createContext, useContext, useEffect, useState } from "react";
import jwtDecode from "jwt-decode";
import api from "../utils/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  const loadUserFromToken = () => {
    if (typeof window === "undefined") return;
    const token = localStorage.getItem(process.env.NEXT_PUBLIC_JWT_STORAGE_KEY);
    if (token) {
      try {
        const decoded = jwtDecode(token);
        if (decoded.exp * 1000 < Date.now()) {
          logout();
          return;
        }
        setUser({ id: decoded.id, email: decoded.email, role: decoded.role });
      } catch {
        logout();
      }
    }
  };

  useEffect(() => {
    loadUserFromToken();
  }, []);

  const login = async (email, password) => {
    const response = await api.post("/auth/login", { email, password });
    const { token, user } = response.data;
    localStorage.setItem(process.env.NEXT_PUBLIC_JWT_STORAGE_KEY, token);
    setUser(user);
  };

  const logout = () => {
    localStorage.removeItem(process.env.NEXT_PUBLIC_JWT_STORAGE_KEY);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
