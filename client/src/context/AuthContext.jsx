import React, { createContext, useContext, useState, useEffect } from 'react';
import { setAccessToken } from '../api/axiosClient';
import { authApi } from '../api/auth.api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Check auth state on mount (silent refresh only if session cookie/flag exists)
  useEffect(() => {
    const initAuth = async () => {
      const hasSession =
        localStorage.getItem('hasSession') === 'true' ||
        document.cookie.includes('hasSession=true') ||
        document.cookie.includes('refreshToken=');

      if (!hasSession) {
        setLoading(false);
        return;
      }

      try {
        const res = await authApi.refresh();
        if (res?.accessToken) {
          setAccessToken(res.accessToken);
          setUser(res.user || null);
          localStorage.setItem('hasSession', 'true');
        } else {
          localStorage.removeItem('hasSession');
        }
      } catch (err) {
        // Not logged in or expired refresh token
        localStorage.removeItem('hasSession');
        setAccessToken(null);
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    initAuth();
  }, []);

  const login = async (credentials) => {
    const res = await authApi.login(credentials);
    const { accessToken, user: userData } = res;
    setAccessToken(accessToken);
    setUser(userData);
    localStorage.setItem('hasSession', 'true');
    return userData;
  };

  const register = async (data) => {
    const res = await authApi.register(data);
    const { accessToken, user: userData } = res;
    setAccessToken(accessToken);
    setUser(userData);
    localStorage.setItem('hasSession', 'true');
    return userData;
  };

  const logout = async () => {
    try {
      await authApi.logout();
    } catch (err) {
      console.error('Logout error:', err);
    } finally {
      localStorage.removeItem('hasSession');
      setAccessToken(null);
      setUser(null);
    }
  };

  const updateUser = (updatedUser) => {
    setUser((prev) => ({ ...prev, ...updatedUser }));
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isAuthenticated: !!user,
        login,
        register,
        logout,
        updateUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
