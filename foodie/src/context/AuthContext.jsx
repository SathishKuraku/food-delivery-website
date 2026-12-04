
import { createContext, useContext, useState } from "react";
import API from "../services/api";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("foodieUser");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const register = async (userData) => {
    const response = await API.get("/users");

    const existingUser = response.data.find(
      (item) => item.email === userData.email
    );

    if (existingUser) {
      throw new Error("Email already registered");
    }

    const result = await API.post("/users", userData);

    setUser(result.data);
    localStorage.setItem("foodieUser", JSON.stringify(result.data));

    return result.data;
  };

  const login = async (email, password) => {
    const response = await API.get("/users");

    const loggedUser = response.data.find(
      (item) =>
        item.email === email && item.password === password
    );

    if (!loggedUser) {
      throw new Error("Invalid email or password");
    }

    setUser(loggedUser);
    localStorage.setItem("foodieUser", JSON.stringify(loggedUser));

    return loggedUser;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("foodieUser");
  };

  return (
    <AuthContext.Provider
      value={{ user, register, login, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
