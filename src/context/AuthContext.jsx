import { createContext, useContext, useState, useEffect } from "react";
import { USERS } from "../data/dummyData";

const AuthContext = createContext();

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const storedUser = localStorage.getItem("dayflow_user");
    return storedUser ? JSON.parse(storedUser) : null;
  });
  const [loading, setLoading] = useState(false); // No need for loading if syncing sync

  const login = (email, password) => {
    const foundUser = USERS.find((u) => u.email === email && u.password === password);
    if (foundUser) {
      setUser(foundUser);
      localStorage.setItem("dayflow_user", JSON.stringify(foundUser));
      return { success: true, role: foundUser.role };
    }
    return { success: false, message: "Invalid email or password" };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("dayflow_user");
  };

  const register = () => {
      // In a real app we would add to DB. Here we can just mock success.
      return { success: true, message: "Registration successful! Please login." };
  }

  const value = {
    user,
    login,
    logout,
    register,
    loading
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
