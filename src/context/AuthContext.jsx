import { createContext, useState, useEffect } from "react";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

 
  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

 
  function registerUser(data) {
    localStorage.setItem("registeredUser", JSON.stringify(data));
    alert("Registration Successful!");
  }

 
  function login(email, pwd) {
    const savedUser = JSON.parse(localStorage.getItem("registeredUser"));

    if (!savedUser) {
      alert("No user found! Please register first.");
      return false;
    }

    if (savedUser.email === email && savedUser.pwd === pwd) {
      setUser(savedUser);
      localStorage.setItem("user", JSON.stringify(savedUser));
      alert("Login Successful!");
      return true;
    }

    alert("Invalid email or password");
    return false;
  }

  function logout() {
    setUser(null);
    localStorage.removeItem("user");
  }

  return (
    <AuthContext.Provider value={{ user, registerUser, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
