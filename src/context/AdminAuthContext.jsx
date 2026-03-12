import React, { createContext, useContext, useEffect, useState } from 'react';
import { login as authLogin, logout as authLogout, isLoggedIn } from '../services/authService.js';

// AdminAuthContext exposes authentication state and actions for the
// administrator. When logged in as admin the app will bypass device
// authentication and enable admin features.

// Create a context for admin authentication state. Exporting the
// context itself allows other modules (such as custom hooks) to
// access it directly if needed.
export const AdminAuthContext = createContext(null);

export function AdminAuthProvider({ children }) {
  const [isAdmin, setIsAdmin] = useState(false);

  // On mount, check sessionStorage for existing admin login
  useEffect(() => {
    setIsAdmin(isLoggedIn());
  }, []);

  const login = (username, password) => {
    const success = authLogin(username, password);
    setIsAdmin(success);
    return success;
  };

  const logout = () => {
    authLogout();
    setIsAdmin(false);
  };

  return (
    <AdminAuthContext.Provider value={{ isAdmin, login, logout }}>
      {children}
    </AdminAuthContext.Provider>
  );
}

export const useAdminAuth = () => useContext(AdminAuthContext);