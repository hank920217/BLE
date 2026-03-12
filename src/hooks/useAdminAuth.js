// Proxy hook to access admin authentication context.
import { useContext } from 'react';
import { AdminAuthContext } from '../context/AdminAuthContext.jsx';

export default function useAdminAuth() {
  return useContext(AdminAuthContext);
}