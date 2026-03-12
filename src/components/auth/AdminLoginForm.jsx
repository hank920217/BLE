import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAdminAuth } from '../../context/AdminAuthContext.jsx';
import { useModal } from '../../context/ModalContext.jsx';

// AdminLoginForm renders a simple username/password form for the admin. On
// successful login the user is redirected to the protected admin page.
export default function AdminLoginForm() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useAdminAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const { showAlertModal } = useModal();

  const from = location.state?.from?.pathname || '/admin';

  const handleSubmit = e => {
    e.preventDefault();
    const success = login(username.trim(), password.trim());
    if (success) {
      navigate(from, { replace: true });
    } else {
      showAlertModal({ title: '登入失敗', message: '帳號或密碼錯誤。' });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="login-form">
      <div className="form-group">
        <label htmlFor="username">帳號</label>
        <input
          id="username"
          type="text"
          value={username}
          onChange={e => setUsername(e.target.value)}
          required
        />
      </div>
      <div className="form-group">
        <label htmlFor="password">密碼</label>
        <input
          id="password"
          type="password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          required
        />
      </div>
      <button type="submit" className="btn-primary">
        登入
      </button>
    </form>
  );
}