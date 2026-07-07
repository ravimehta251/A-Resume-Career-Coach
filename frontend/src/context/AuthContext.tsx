import { createContext, useContext, useEffect, useState } from 'react';
import { authService } from '../services/authService';
import { storage } from '../utils/storage';

interface AuthUser {
  _id: string;
  name: string;
  email: string;
  role: 'Student' | 'Admin';
  profilePhoto?: string;
}

interface AuthContextValue {
  user: AuthUser | null;
  loading: boolean;
  login: (payload: { token: string; user: AuthUser }) => void;
  logout: () => Promise<void>;
  refreshProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<AuthUser | null>(storage.getUser());
  const [loading, setLoading] = useState(Boolean(storage.getToken()));

  const login = (payload: { token: string; user: AuthUser }) => {
    storage.setToken(payload.token);
    storage.setUser(payload.user);
    setUser(payload.user);
  };

  const logout = async () => {
    try {
      await authService.logout();
    } finally {
      storage.clearToken();
      storage.clearUser();
      setUser(null);
    }
  };

  const refreshProfile = async () => {
    if (!storage.getToken()) {
      setLoading(false);
      return;
    }

    try {
      const profile = await authService.profile();
      setUser(profile);
      storage.setUser(profile);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void refreshProfile();
  }, []);

  return <AuthContext.Provider value={{ user, loading, login, logout, refreshProfile }}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
