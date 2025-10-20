import React, { createContext, useState, useEffect, useContext, ReactNode, useRef, useCallback } from 'react';
import { User, getCurrentUser, logout as apiLogout, clearUserCache } from '../api/auth';
import { toast } from 'sonner';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  setUser: (user: User | null) => void;
  logout: () => void;
  resetSessionTimer: () => void;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const SESSION_TIMEOUT = 10 * 60 * 1000; // 10 minutes in milliseconds
const WARNING_TIME = 60 * 1000; // Show warning 1 minute before expiry

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const sessionTimerRef = useRef<NodeJS.Timeout | null>(null);
  const warningTimerRef = useRef<NodeJS.Timeout | null>(null);
  const warningShownRef = useRef(false);

  const clearTimers = useCallback(() => {
    if (sessionTimerRef.current) {
      clearTimeout(sessionTimerRef.current);
      sessionTimerRef.current = null;
    }
    if (warningTimerRef.current) {
      clearTimeout(warningTimerRef.current);
      warningTimerRef.current = null;
    }
    warningShownRef.current = false;
  }, []);

  const logout = useCallback(() => {
    clearTimers();
    apiLogout(); // Clear token from localStorage
    clearUserCache(); // Clear user cache
    
    // Clear React Query cache to prevent cross-user data leakage
    const queryClient = (window as any).queryClient;
    if (queryClient) {
      queryClient.clear();
    }
    
    setUser(null);
  }, [clearTimers]);

  const handleSessionExpiry = useCallback(() => {
    toast.error('Your session has expired. Please log in again.');
    logout();
  }, [logout]);

  const showWarning = useCallback(() => {
    if (!warningShownRef.current) {
      warningShownRef.current = true;
      toast.warning('Your session will expire in 1 minute. Please save your work!', {
        duration: 5000,
      });
    }
  }, []);

  const resetSessionTimer = useCallback(() => {
    if (!user) return;

    clearTimers();
    warningShownRef.current = false;

    // Set warning timer (9 minutes from login)
    warningTimerRef.current = setTimeout(showWarning, SESSION_TIMEOUT - WARNING_TIME);
    
    // Set session expiry timer (10 minutes from login)
    sessionTimerRef.current = setTimeout(handleSessionExpiry, SESSION_TIMEOUT);
  }, [user, clearTimers, showWarning, handleSessionExpiry]);

  const refreshUser = useCallback(async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        setUser(null);
        return;
      }
      
      const current = await getCurrentUser();
      setUser(current);
      resetSessionTimer();
    } catch (e) {
      // If token is invalid, clear it and set user to null
      localStorage.removeItem('token');
      setUser(null);
    }
  }, [resetSessionTimer]);

  useEffect(() => {
    const initUser = async () => {
      try {
        // Only try to get current user if token exists
        const token = localStorage.getItem('token');
        if (!token) {
          clearUserCache(); // Clear any stale cache
          setUser(null);
          setLoading(false);
          return;
        }
        
        const current = await getCurrentUser();
        setUser(current);
        // Start session timer after successful login
        resetSessionTimer();
      } catch (e) {
        // If token is invalid, clear it and set user to null
        localStorage.removeItem('token');
        clearUserCache(); // Clear cache on error
        setUser(null);
      } finally {
        setLoading(false);
      }
    };
    initUser();
  }, [resetSessionTimer]);

  // Listen for storage changes (e.g., login/logout in another tab)
  useEffect(() => {
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'token') {
        const queryClient = (window as any).queryClient;
        
        if (!e.newValue) {
          // Token was removed (logout)
          clearUserCache();
          if (queryClient) {
            queryClient.clear();
          }
          setUser(null);
        } else if (e.newValue !== e.oldValue) {
          // Token changed (new login)
          clearUserCache();
          if (queryClient) {
            queryClient.clear();
          }
          // Refresh user data with new token
          refreshUser();
        }
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, [refreshUser]);

  // Listen for session expiry events from API interceptor
  useEffect(() => {
    const handleSessionExpired = () => {
      toast.error('Your session has expired. Please log in again.');
      logout();
    };

    window.addEventListener('session-expired', handleSessionExpired);
    return () => window.removeEventListener('session-expired', handleSessionExpired);
  }, [logout]);

  // Cleanup timers when user logs out
  useEffect(() => {
    if (!user) {
      clearTimers();
    }
  }, [user, clearTimers]);

  return (
    <AuthContext.Provider value={{ user, loading, setUser, logout, resetSessionTimer, refreshUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
