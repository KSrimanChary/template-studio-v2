import { ProjectConfig } from '../state/types';

export function genAuthContext(c: ProjectConfig): string {
  const ts = c.typescript;
  return `import { createContext, useContext, useState${ts ? ', ReactNode' : ''} } from 'react';
${ts ? `
interface User { email: string; name: string; token: string; }
interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
}
` : ''}
const AuthContext = createContext${ts ? '<AuthContextType | null>' : ''}(null);

export function AuthProvider({ children }${ts ? ': { children: ReactNode }' : ''}) {
  const [user, setUser] = useState${ts ? '<User | null>' : ''}(() => {
    try {
      const s = sessionStorage.getItem('auth_user');
      return s ? JSON.parse(s) : null;
    } catch { return null; }
  });

  const login = async (email${ts ? ': string' : ''}, password${ts ? ': string' : ''})${ts ? ': Promise<boolean>' : ''} => {
    // Mock JWT — replace with real API call
    if (password !== 'password') return false;
    const payload = { email, exp: Date.now() + 3600_000 };
    const token = btoa(JSON.stringify(payload));
    const u = { email, name: email.split('@')[0], token };
    setUser(u);
    sessionStorage.setItem('auth_user', JSON.stringify(u));
    return true;
  };

  const logout = () => {
    setUser(null);
    sessionStorage.removeItem('auth_user');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be inside AuthProvider');
  return ctx;
}
`;
}

export function genProtectedRoute(c: ProjectConfig): string {
  return `import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from './AuthContext';

export function ProtectedRoute() {
  const { user } = useAuth();
  return user ? <Outlet /> : <Navigate to="/login" replace />;
}
`;
}
