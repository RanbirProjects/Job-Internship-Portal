import { createContext, useContext, useState, useCallback } from "react";

const AuthContext = createContext(null);

const readUser = () => {
  try {
    return JSON.parse(localStorage.getItem("fh_user"));
  } catch {
    return null;
  }
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(readUser);

  // data = AuthResponse from the API: { token, id, name, email, role }
  const login = useCallback((data) => {
    const { token, ...profile } = data;
    localStorage.setItem("fh_token", token);
    localStorage.setItem("fh_user", JSON.stringify(profile));
    setUser(profile);
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem("fh_token");
    localStorage.removeItem("fh_user");
    setUser(null);
  }, []);

  const updateName = useCallback((name) => {
    setUser((u) => {
      const next = { ...u, name };
      localStorage.setItem("fh_user", JSON.stringify(next));
      return next;
    });
  }, []);

  return (
    <AuthContext.Provider value={{ user, login, logout, updateName }}>{children}</AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
