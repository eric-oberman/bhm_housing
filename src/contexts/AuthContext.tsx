import React, { createContext, useContext, useState, useEffect } from 'react';

// User types (moved from shared package for deployment)
interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: 'student' | 'staff' | 'admin';
  status: 'active' | 'inactive' | 'suspended' | 'graduated';
  createdAt: string;
  updatedAt: string;
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (credentials: LoginCredentials) => Promise<void>;
  logout: () => void;
  switchUserRole: (newRole: 'student' | 'staff' | 'admin') => void;
}

interface LoginCredentials {
  email: string;
  password: string;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Demo users for authentication simulation
const DEMO_USERS: Record<string, User> = {
  'admin@binghamton.edu': {
    id: 'demo-admin-123',
    firstName: 'Demo',
    lastName: 'Admin',
    email: 'admin@binghamton.edu',
    role: 'admin',
    status: 'active',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  'housing.director@binghamton.edu': {
    id: 'staff-housing-001',
    firstName: 'Sarah',
    lastName: 'Johnson',
    email: 'housing.director@binghamton.edu',
    role: 'staff',
    status: 'active',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  'student@binghamton.edu': {
    id: 'student-demo-001',
    firstName: 'Alex',
    lastName: 'Student',
    email: 'student@binghamton.edu',
    role: 'student',
    status: 'active',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
};

// Simulated JWT token for demo purposes
const generateMockJWT = (user: User): string => {
  const header = btoa(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
  const payload = btoa(JSON.stringify({
    sub: user.id,
    email: user.email,
    role: user.role,
    iat: Math.floor(Date.now() / 1000),
    exp: Math.floor(Date.now() / 1000) + (24 * 60 * 60), // 24 hours
  }));
  const signature = btoa(`demo-signature-${user.id}`);

  return `${header}.${payload}.${signature}`;
};

const parseJWT = (token: string): any => {
  try {
    const payload = token.split('.')[1];
    return JSON.parse(atob(payload));
  } catch {
    return null;
  }
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const initializeAuth = async () => {
      try {
        // Check for stored token
        const token = localStorage.getItem('auth_token');
        if (token) {
          const payload = parseJWT(token);
          if (payload && payload.exp > Math.floor(Date.now() / 1000)) {
            // Token is valid, find user
            const storedUser = Object.values(DEMO_USERS).find(u => u.id === payload.sub);
            if (storedUser) {
              setUser(storedUser);
            } else {
              localStorage.removeItem('auth_token');
            }
          } else {
            localStorage.removeItem('auth_token');
          }
        }
      } catch (error) {
        console.error('Authentication initialization failed:', error);
        localStorage.removeItem('auth_token');
      } finally {
        setIsLoading(false);
      }
    };

    initializeAuth();
  }, []);

  const login = async (credentials: LoginCredentials): Promise<void> => {
    setIsLoading(true);

    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    try {
      const user = DEMO_USERS[credentials.email];

      if (!user) {
        throw new Error('Invalid email or password');
      }

      // For demo purposes, any password works
      // In real implementation, this would verify against backend

      const token = generateMockJWT(user);
      localStorage.setItem('auth_token', token);
      setUser(user);
    } catch (error) {
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem('auth_token');
    setUser(null);
  };

  const switchUserRole = (newRole: 'student' | 'staff' | 'admin') => {
    if (!user) return;

    // Find a demo user with the requested role
    const newUser = Object.values(DEMO_USERS).find(u => u.role === newRole);
    if (newUser) {
      const token = generateMockJWT(newUser);
      localStorage.setItem('auth_token', token);
      setUser(newUser);
    }
  };

  const value: AuthContextType = {
    user,
    isLoading,
    isAuthenticated: !!user,
    login,
    logout,
    switchUserRole,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};