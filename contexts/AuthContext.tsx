"use client";
import {
  createContext,
  useContext,
  useState,
  ReactNode,
  useEffect,
  useCallback,
  useMemo,
  useSyncExternalStore,
} from "react";
import { TUser } from "@/types";
import { jwtDecode, JwtPayload } from "jwt-decode";
import { getCookie, deleteCookie } from "cookies-next";

type User = null | TUser;

type AuthContextType = {
  loading: boolean;
  user: User;
  login: (userDetails: User) => void;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const INVALID_TOKEN = Symbol("invalid-token");

const noopSubscribe = () => () => {};

const clearTokenCookie = () => {
  deleteCookie("zoommentToken");
  deleteCookie("zoommentToken", {
    path: "/",
    domain: `.${window.location.hostname}`,
  });
};

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const token = getCookie("zoommentToken");

  // false during SSR and hydration, true afterwards: the cookie is only
  // readable on the client, so we stay "loading" until then.
  const isClient = useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false
  );

  // Explicit login()/logout() calls take precedence over the cookie.
  const [override, setOverride] = useState<{ user: User } | null>(null);

  const decoded = useMemo(() => {
    if (!isClient || !token) return null;
    try {
      return jwtDecode(token) as JwtPayload & TUser;
    } catch {
      return INVALID_TOKEN;
    }
  }, [isClient, token]);

  // Malformed token: drop it and continue as a logged-out visitor.
  useEffect(() => {
    if (decoded === INVALID_TOKEN) clearTokenCookie();
  }, [decoded]);

  const tokenUser: User = decoded === INVALID_TOKEN ? null : decoded;
  const user = override ? override.user : tokenUser;
  const loading = !isClient;

  const login = useCallback((userDetails: User) => {
    setOverride({ user: userDetails });
  }, []);

  const logout = useCallback(() => {
    clearTokenCookie();
    setOverride({ user: null });
  }, []);

  return (
    <AuthContext.Provider value={{ user, login, loading, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
