import type React from "react";
import {
  createContext,
  useContext,
  useState,
  useEffect,
  type ReactNode,
  useCallback,
} from "react";
import Cookies from "js-cookie";
import { jwtDecode } from "jwt-decode";

interface JwtPayload {
  sub: string;
  id: number;
  username: string;
  email: string;
  isConfirmed: boolean;
  exp: number;
}

interface AuthContextType {
  user: JwtPayload | null;
  IsAuthenticated: () => Promise<boolean>;
  login: (token: string) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within an AuthProvider");
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<JwtPayload | null>(null);

  const loadUserFromCookie = useCallback(() => {
    const token = Cookies.get("token");
    if (token) {
      try {
        const decoded = jwtDecode<JwtPayload>(token);
        // Vérifier expiration
        const now = Date.now() / 1000;
        if (decoded.exp < now) {
          Cookies.remove("token");
          setUser(null);
        } else {
          setUser(decoded);
        }
      } catch (error) {
        console.error("Token invalide");
        Cookies.remove("token");
        setUser(null);
      }
    } else {
      setUser(null);
    }
  }, []);

  useEffect(() => {
    loadUserFromCookie();
  }, [loadUserFromCookie]);

  const login = (token: string) => {
    Cookies.set("token", token, {
      expires: new Date(Date.now() + 10 * 60 * 1000), // 10 minutes
    });
    loadUserFromCookie();
  };

  const logout = () => {
    Cookies.remove("token");
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        IsAuthenticated: async () => {
          const token = Cookies.get("token");
          if (token) {
            try {
              const decoded = jwtDecode<JwtPayload>(token);
              // Vérifier expiration
              const now = Date.now() / 1000;
              return decoded.exp > now;
            } catch (error) {
              console.error("Token invalide");
              return false;
            }
          }
          return false;
        },
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
