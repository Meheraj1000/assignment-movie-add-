import React, { createContext, useContext, useEffect, useState } from "react";
import { 
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  GoogleAuthProvider,
  onAuthStateChanged
} from "firebase/auth";
import { auth } from "./firebase.init";

const AuthContext = createContext();
export const useAuth = () => useContext(AuthContext);

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const googleProvider = new GoogleAuthProvider();

  // Mock username database for demonstration
  const existingUsernames = ["admin", "john", "alice"];

  // Check if username is available
  const checkUsername = async (username) => {
    // Replace this with real backend check
    await new Promise(res => setTimeout(res, 300)); // simulate API delay
    return !existingUsernames.includes(username.toLowerCase());
  };

  // Register user
  const handleRegister = async (email, password, role = "user", subscription = "free", options = {}) => {
    setLoading(true);
    const res = await createUserWithEmailAndPassword(auth, email, password);
    
    const newUser = {
      ...res.user,
      role,
      subscription,
      username: options.username || "",
      profilePicUrl: options.profilePicFile ? URL.createObjectURL(options.profilePicFile) : ""
    };

    setUser(newUser);
    localStorage.setItem("role", role);
    localStorage.setItem("subscription", subscription);
    setLoading(false);
    return res;
  };

  // Email/password login
  const handleLogin = async (email, password) => {
    setLoading(true);
    const res = await signInWithEmailAndPassword(auth, email, password);
    const role = localStorage.getItem("role") || "user";
    const subscription = localStorage.getItem("subscription") || "free";
    setUser({ ...res.user, role, subscription });
    setLoading(false);
    return res;
  };

  // Google login
  const handleGoogleLogin = async (role = "user", subscription = "free") => {
    setLoading(true);
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const loggedInUser = { ...result.user, role, subscription };
      setUser(loggedInUser);
      localStorage.setItem("role", role);
      localStorage.setItem("subscription", subscription);
      setLoading(false);
      return loggedInUser;
    } catch (error) {
      setLoading(false);
      throw error;
    }
  };

  // Logout
  const handleLogout = async () => {
    setLoading(true);
    await signOut(auth);
    setUser(null);
    setLoading(false);
  };

  // Persist user
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, currentUser => {
      if (currentUser) {
        const role = localStorage.getItem("role") || "user";
        const subscription = localStorage.getItem("subscription") || "free";
        setUser({ ...currentUser, role, subscription });
      } else {
        setUser(null);
      }
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  return (
    <AuthContext.Provider value={{
      user,
      loading,
      handleRegister,
      handleLogin,
      handleGoogleLogin,
      handleLogout,
      checkUsername
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
