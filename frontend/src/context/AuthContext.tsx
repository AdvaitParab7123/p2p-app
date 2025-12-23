import { createContext, useContext, useState, type ReactNode } from 'react';
import type { User, UserRole } from '@/lib/types';
import { mockUsers } from '@/lib/mock-data';

interface AuthContextType {
  currentUser: User | null;
  isAuthenticated: boolean;
  login: (userId: string) => void;
  logout: () => void;
  switchRole: (role: UserRole) => void;
  availableUsers: User[];
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  // Default to employee role for demo
  const [currentUser, setCurrentUser] = useState<User | null>(mockUsers[0]);

  const login = (userId: string) => {
    const user = mockUsers.find(u => u.id === userId);
    if (user) {
      setCurrentUser(user);
    }
  };

  const logout = () => {
    setCurrentUser(null);
  };

  const switchRole = (role: UserRole) => {
    const userWithRole = mockUsers.find(u => u.role === role);
    if (userWithRole) {
      setCurrentUser(userWithRole);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        isAuthenticated: currentUser !== null,
        login,
        logout,
        switchRole,
        availableUsers: mockUsers,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

// Role display names
export const roleDisplayNames: Record<UserRole, string> = {
  employee: 'Employee',
  dept_head: 'Department Head',
  finance: 'Finance Admin',
  vendor: 'Vendor Portal',
};

// Role colors for badges
export const roleColors: Record<UserRole, string> = {
  employee: 'bg-blue-100 text-blue-800',
  dept_head: 'bg-purple-100 text-purple-800',
  finance: 'bg-green-100 text-green-800',
  vendor: 'bg-orange-100 text-orange-800',
};

