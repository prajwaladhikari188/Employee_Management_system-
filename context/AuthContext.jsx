import {
  createContext,
  useContext,
  useState,
} from "react";

const AuthContext = createContext(null);

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
};

function readStoredUser() {
  try {
    const localUser = localStorage.getItem("ems_user");
    if (localUser) return JSON.parse(localUser);
    const sessionUser = sessionStorage.getItem("ems_user");
    return sessionUser ? JSON.parse(sessionUser) : null;
  } catch {
    return null;
  }
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(readStoredUser);
  const [loading, setLoading] = useState(false);

  const login = async (identifier, password, rememberMe = true) => {
    setLoading(true);

    try {
      const cleanIdentifier = identifier?.trim();
      if (!cleanIdentifier || !password) {
        throw new Error("Email/username and password are required.");
      }

      if (password.length < 6) {
        throw new Error("Password must be at least 6 characters.");
      }

      // Small delay to show realistic authentication loading feedback.
      await new Promise((resolve) => setTimeout(resolve, 350));

      const normalized = cleanIdentifier.toLowerCase();

      // Check registered accounts first.
      let matchedUser = null;
      try {
        const registered = JSON.parse(localStorage.getItem("ems_users") || "[]");
        if (Array.isArray(registered)) {
          matchedUser = registered.find(
            (u) =>
              u.email?.toLowerCase() === normalized ||
              u.name?.toLowerCase() === normalized
          );
        }
      } catch {
        matchedUser = null;
      }

      if (matchedUser) {
        if (matchedUser.password !== password) {
          throw new Error("Invalid password. Please check your credentials.");
        }
      } else if (
        (normalized === "admin@employeepro.com" || normalized === "admin") &&
        password !== "password123"
      ) {
        throw new Error(
          "Invalid password for demo admin. Use password123 or create an account."
        );
      } else if (!normalized.includes("@") && normalized !== "admin") {
        throw new Error(
          "Enter a valid email address or username (e.g., admin)."
        );
      }

      const profileEmail =
        matchedUser?.email ||
        (normalized === "admin" ? "admin@employeepro.com" : cleanIdentifier);

      let savedProfile = {};
      try {
        const profiles = JSON.parse(
          localStorage.getItem("ems_user_profiles") || "{}"
        );
        savedProfile = profiles[profileEmail.toLowerCase()] || {};
      } catch {
        savedProfile = {};
      }

      const authenticatedUser = matchedUser
        ? {
            id: matchedUser.id,
            name: savedProfile.name || matchedUser.name,
            email: matchedUser.email,
            role: savedProfile.role || matchedUser.role,
            avatar: savedProfile.avatar || "",
            avatarMeta: savedProfile.avatarMeta || null,
          }
        : {
            id: "admin-001",
            name: savedProfile.name || "System Administrator",
            email: profileEmail,
            role: savedProfile.role || "admin",
            avatar: savedProfile.avatar || "",
            avatarMeta: savedProfile.avatarMeta || null,
          };

      setUser(authenticatedUser);

      localStorage.removeItem("ems_user");
      sessionStorage.removeItem("ems_user");

      if (rememberMe) {
        localStorage.setItem("ems_user", JSON.stringify(authenticatedUser));
        localStorage.setItem("ems_remember_email", cleanIdentifier);
      } else {
        sessionStorage.setItem("ems_user", JSON.stringify(authenticatedUser));
        localStorage.removeItem("ems_remember_email");
      }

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

  const logout = () => {
    setUser(null);
    localStorage.removeItem("ems_user");
    sessionStorage.removeItem("ems_user");
  };

  const updateProfile = (updatedData) => {
    setUser((previousUser) => {
      if (!previousUser) return null;

      const updatedUser = {
        ...previousUser,
        ...updatedData,
      };

      try {
        const profiles = JSON.parse(
          localStorage.getItem("ems_user_profiles") || "{}"
        );
        if (updatedUser.email) {
          profiles[updatedUser.email.toLowerCase()] = {
            name: updatedUser.name,
            role: updatedUser.role,
            avatar: updatedUser.avatar || "",
            avatarMeta: updatedUser.avatarMeta || null,
          };
          localStorage.setItem("ems_user_profiles", JSON.stringify(profiles));
        }
      } catch {
        // Ignore storage write errors.
      }

      if (localStorage.getItem("ems_user")) {
        localStorage.setItem("ems_user", JSON.stringify(updatedUser));
      } else {
        sessionStorage.setItem("ems_user", JSON.stringify(updatedUser));
      }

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
