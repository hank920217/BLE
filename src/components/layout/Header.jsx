import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAdminAuth } from '../../context/AdminAuthContext.jsx';
import '../../styles/layout.css';

// Header displays the application title and login/logout controls. It
// adapts depending on whether the user is logged in as admin.
export default function Header() {
  const { isAdmin, logout } = useAdminAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="app-header">
      <h1 className="app-title">MAHO 藍牙控制器</h1>
      <nav>
        {isAdmin ? (
          <button className="btn-link" onClick={handleLogout}>
            登出
          </button>
        ) : (
          <Link to="/admin-login" className="btn-link">
            管理者登入
          </Link>
        )}
      </nav>
    </header>
  );
}