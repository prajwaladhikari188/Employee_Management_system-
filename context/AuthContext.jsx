
import {
  createContext,
  useContext,
  useState,
} from "react";

// Create Authentication Context
const AuthContext = createContext(null);

// Custom Hook
// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
};

// Authentication Provider
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      const savedUser = localStorage.getItem("ems_user");
      return savedUser ? JSON.parse(savedUser) : null;
    } catch {
      return null;
    }
  });

  const [loading, setLoading] = useState(false);

  // Login Function
  const login = async (email, password) => {
    setLoading(true);

    try {
      if (!email || !password) {
        throw new Error("Email and password are required.");
      }

      // Demo authentication only.
      // Replace with your backend API authentication.
      let matchedUser = null;
      try {
        const registered = JSON.parse(localStorage.getItem("ems_users") || "[]");
        if (Array.isArray(registered)) {
          matchedUser = registered.find(
            (u) => u.email?.toLowerCase() === email.trim().toLowerCase()
          );
        }
      } catch {
        matchedUser = null;
      }

      if (matchedUser && matchedUser.password !== password) {
        throw new Error("Invalid email or password.");
      }

      const authenticatedUser = matchedUser
        ? {
            id: matchedUser.id,
            name: matchedUser.name,
            email: matchedUser.email,
            role: matchedUser.role,
          }
        : {
            id: "admin-001",
            name: "System Administrator",
            email: email.trim(),
            role: "admin",
          };

      setUser(authenticatedUser);
      localStorage.setItem("ems_user", JSON.stringify(authenticatedUser));

      return {
        success: true,
        message: "Login successful!",
        user: authenticatedUser,
      };
    } catch (error) {
      return {
        success: false,
        message: error.message,
      };
    } finally {
      setLoading(false);
    }
  };

  // Signup Function
  const signup = async ({ name, email, password, role = "employee" }) => {
    setLoading(true);

    try {
      const cleanName = name?.trim();
      const cleanEmail = email?.trim().toLowerCase();

      if (!cleanName || !cleanEmail || !password) {
        throw new Error("All required fields must be filled.");
      }

      let registered = [];
      try {
        const saved = JSON.parse(localStorage.getItem("ems_users") || "[]");
        registered = Array.isArray(saved) ? saved : [];
      } catch {
        registered = [];
      }

      const exists = registered.some(
        (u) => u.email?.toLowerCase() === cleanEmail
      );
      if (exists) {
        throw new Error("An account with this email already exists.");
      }

      const newUserRecord = {
        id: crypto.randomUUID(),
        name: cleanName,
        email: cleanEmail,
        role,
        password,
      };

      localStorage.setItem(
        "ems_users",
        JSON.stringify([...registered, newUserRecord])
      );

      const sessionUser = {
        id: newUserRecord.id,
        name: newUserRecord.name,
        email: newUserRecord.email,
        role: newUserRecord.role,
      };

      setUser(sessionUser);
      localStorage.setItem("ems_user", JSON.stringify(sessionUser));

      return {
        success: true,
        message: "Account created successfully!",
        user: sessionUser,
      };
    } catch (error) {
      return {
        success: false,
        message: error.message,
      };
    } finally {
      setLoading(false);
    }
  };

  // Logout Function
  const logout = () => {
    setUser(null);
    localStorage.removeItem("ems_user");
  };

  // Update User Profile
  const updateProfile = (updatedData) => {
    setUser((previousUser) => {
      if (!previousUser) return null;

      const updatedUser = {
        ...previousUser,
        ...updatedData,
      };

      localStorage.setItem(
        "ems_user",
        JSON.stringify(updatedUser)
      );

      return updatedUser;
    });
  };

  const value = {
    user,
    loading,
    isAuthenticated: Boolean(user),
    login,
    signup,
    logout,
    updateProfile,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
