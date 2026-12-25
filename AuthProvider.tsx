import { useCallback, useEffect, useState, type ReactNode } from "react";
import { AuthContext, type User } from "./AuthContext";

const API = "/api";

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const response = await fetch(`${API}${path}`, {
    credentials: "include",
    headers: { "Content-Type": "application/json", ...options.headers },
    ...options,
  });
  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw new Error(body.message || `Request failed (${response.status})`);
  }
  if (response.status === 204) return undefined as T;
  return response.json() as Promise<T>;
}

function unwrapUser(payload: any): User {
  return payload.user ?? payload.data?.user ?? payload.data ?? payload;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  const refreshMe = useCallback(async () => {
    try {
      const result = await request<any>("/auth/me");
      setUser(unwrapUser(result));
    } catch {
      setUser(null);
    }
  }, []);

  useEffect(() => {
    let active = true;
    request<any>("/auth/me")
      .then((result) => { if (active) setUser(unwrapUser(result)); })
      .catch(() => { if (active) setUser(null); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  const login = async (email: string, password: string) => {
    const result = await request<any>("/auth/login", {
      method: "POST", body: JSON.stringify({ email, password }),
    });
    setUser(unwrapUser(result));
    await refreshMe().catch(() => undefined);
  };

  const register = async (name: string, email: string, password: string) => {
    const result = await request<any>("/auth/register", {
      method: "POST", body: JSON.stringify({ name, email, password }),
    });
    const createdUser = result?.user || result?.data?.user;
    if (createdUser) setUser(createdUser);
    else await refreshMe();
  };

  const logout = async () => {
    try {
      await request("/auth/logout", { method: "POST" });
    } finally {
      setUser(null);
    }
  };

  const updateProfile = async (data: { name: string; bio: string; location: string; skills: string[] }) => {
    if (!user?._id) throw new Error("You must be signed in.");
    const result = await request<any>(`/users/${user._id}`, {
      method: "PATCH", body: JSON.stringify(data),
    });
    const updated = unwrapUser(result);
    setUser(updated);
    return updated;
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, refreshMe, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
}
