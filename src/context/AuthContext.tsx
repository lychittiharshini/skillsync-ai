import React, { createContext, useContext, useState, useEffect } from 'react';
import { User } from '../types';
import { apiClient } from '../lib/api';
import { auth, googleProvider, firestoreService } from '../lib/firebase';
import { signInWithPopup, signOut as firebaseSignOut } from 'firebase/auth';

interface AuthContextType {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (credentials: { email: string; password: string }) => Promise<void>;
  loginWithGoogle: (targetCareerId?: string, customCareerName?: string) => Promise<void>;
  register: (data: { fullName: string; email: string; password: string; confirmPassword?: string; targetCareerId?: string; customCareerName?: string }) => Promise<void>;
  logout: () => void;
  refreshUser: () => Promise<void>;
  updateUserLocal: (updates: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(() => localStorage.getItem('skillgap_token'));
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const fetchCurrentUser = async () => {
    try {
      if (!localStorage.getItem('skillgap_token')) {
        setUser(null);
        setIsLoading(false);
        return;
      }
      const data = await apiClient.getMe();
      setUser(data);

      // Sync user profile with Firestore in background
      if (data?.id) {
        firestoreService.saveUserProfile(data.id, {
          id: data.id,
          email: data.email,
          fullName: data.fullName,
          targetCareerId: data.targetCareerId,
          targetCareerName: data.targetCareerName,
        });
      }
    } catch (error) {
      console.warn('Session check failed or token expired:', error);
      localStorage.removeItem('skillgap_token');
      setToken(null);
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchCurrentUser();
  }, []);

  const login = async (credentials: { email: string; password: string }) => {
    const res = await apiClient.login(credentials);
    localStorage.setItem('skillgap_token', res.token);
    setToken(res.token);
    setUser(res.user);
    if (res.user?.id) {
      await firestoreService.saveUserProfile(res.user.id, {
        id: res.user.id,
        email: res.user.email,
        fullName: res.user.fullName,
        targetCareerId: res.user.targetCareerId,
        targetCareerName: res.user.targetCareerName,
      });
    }
    await fetchCurrentUser();
  };

  const loginWithGoogle = async (targetCareerId?: string, customCareerName?: string) => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const fbUser = result.user;
      
      const res = await apiClient.loginWithGoogle({
        email: fbUser.email || '',
        fullName: fbUser.displayName || fbUser.email?.split('@')[0] || 'Engineer',
        uid: fbUser.uid,
        targetCareerId,
        customCareerName,
      });

      localStorage.setItem('skillgap_token', res.token);
      setToken(res.token);
      setUser(res.user);

      // Persist in Firestore
      await firestoreService.saveUserProfile(res.user.id, {
        id: res.user.id,
        email: res.user.email,
        fullName: res.user.fullName,
        targetCareerId: res.user.targetCareerId,
        targetCareerName: res.user.targetCareerName,
        firebaseUid: fbUser.uid,
        photoURL: fbUser.photoURL,
      });

      await fetchCurrentUser();
    } catch (err: any) {
      console.error('Firebase Google Sign-In error:', err);
      throw err;
    }
  };

  const register = async (data: { fullName: string; email: string; password: string; confirmPassword?: string; targetCareerId?: string; customCareerName?: string }) => {
    const res = await apiClient.register(data);
    localStorage.setItem('skillgap_token', res.token);
    setToken(res.token);
    setUser(res.user);

    if (res.user?.id) {
      await firestoreService.saveUserProfile(res.user.id, {
        id: res.user.id,
        email: res.user.email,
        fullName: res.user.fullName,
        targetCareerId: res.user.targetCareerId,
        targetCareerName: res.user.targetCareerName,
      });
    }

    await fetchCurrentUser();
  };

  const logout = () => {
    localStorage.removeItem('skillgap_token');
    setToken(null);
    setUser(null);
    firebaseSignOut(auth).catch(() => {});
  };

  const refreshUser = async () => {
    await fetchCurrentUser();
  };

  const updateUserLocal = (updates: Partial<User>) => {
    setUser(prev => {
      const updated = prev ? { ...prev, ...updates } : null;
      if (updated?.id) {
        firestoreService.saveUserProfile(updated.id, updated);
      }
      return updated;
    });
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated: !!token && !!user,
        isLoading,
        login,
        loginWithGoogle,
        register,
        logout,
        refreshUser,
        updateUserLocal,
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

