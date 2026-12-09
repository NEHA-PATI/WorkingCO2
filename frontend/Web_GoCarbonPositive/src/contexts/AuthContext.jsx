import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { authService } from "@shared/utils/api";
import { clearAuthSession, setAuthSession } from "@shared/utils/authSession";
import { normalizeRole } from "@shared/utils/authUtils";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [role, setRole] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authLoading, setAuthLoading] = useState(true);

  const clearSession = useCallback(() => {
    localStorage.removeItem("authToken");
    localStorage.removeItem("authUser");
    clearAuthSession();
    setUser(null);
    setRole(null);
    setIsAuthenticated(false);
  }, []);

  // 🔁 Restore session
  useEffect(() => {
    try {
      const token = localStorage.getItem("authToken");
      const storedUser = localStorage.getItem("authUser");

      if (token && storedUser) {
        const parsedUser = JSON.parse(storedUser);

        const normalizedRole = normalizeRole(
          parsedUser.role || parsedUser.role_name,
        ) || null;

        setUser(parsedUser);
        setRole(normalizedRole);
        setIsAuthenticated(true);
        setAuthSession({ user: parsedUser, token });
      } else {
        clearAuthSession();
        setUser(null);
        setRole(null);
        setIsAuthenticated(false);
      }
    } catch {
      localStorage.removeItem("authToken");
      localStorage.removeItem("authUser");
      clearAuthSession();
      setUser(null);
      setRole(null);
      setIsAuthenticated(false);
    } finally {
      setAuthLoading(false);
    }
  }, [clearSession]);

  useEffect(() => {
    window.addEventListener("auth:session-expired", clearSession);
    return () =>
      window.removeEventListener("auth:session-expired", clearSession);
  }, [clearSession]);

  useEffect(() => {
    const handleForcedLogout = () => {
      setUser(null);
      setRole(null);
      setIsAuthenticated(false);
    };
    window.addEventListener("auth:logout", handleForcedLogout);
    return () => window.removeEventListener("auth:logout", handleForcedLogout);
  }, []);

  // ✅ NEW: OBJECT-BASED LOGIN (🔥 IMPORTANT)
  const login = ({ token, user }) => {
    if (!token || !user) {
      console.error("❌ Invalid login payload", { token, user });
      return;
    }

    localStorage.setItem("authToken", token);
    localStorage.setItem("authUser", JSON.stringify(user));
    setAuthSession({ user, token });

    const normalizedRole = normalizeRole(user.role || user.role_name) || null;

    setUser(user);
    setRole(normalizedRole);
    setIsAuthenticated(true);
  };

  const updateToken = (token) => {
    if (token) {
      localStorage.setItem("authToken", token);
      setAuthSession({ user, token });
    }
  };

  const logout = async () => {
    try {
      await authService.logout();
    } catch (error) {
      console.error("❌ Logout Error:", error);
    } finally {
      clearSession();
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        role,
        isAuthenticated,
        authLoading,
        login,
        logout,
        updateToken,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
};

export default useAuth;
