import React from 'react';
import PageLayout from '../components/layout/PageLayout.jsx';
import AdminLoginForm from '../components/auth/AdminLoginForm.jsx';
import '../styles/user.css';

// AdminLoginPage renders the login form for administrators. After a
// successful login the user will be redirected to the admin page via
// routing logic contained in AdminLoginForm.
export default function AdminLoginPage() {
  return (
    <PageLayout>
      <div className="page-section">
        <h2 className="mode-title">管理者登入</h2>
        <AdminLoginForm />
      </div>
    </PageLayout>
  );
}