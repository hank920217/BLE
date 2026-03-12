import React from 'react';
import { Link } from 'react-router-dom';
import PageLayout from '../components/layout/PageLayout.jsx';
import '../styles/user.css';

// NotFoundPage is shown when no routes match. It provides a simple
// message and a link back to the home (user) page.
export default function NotFoundPage() {
  return (
    <PageLayout>
      <div className="page-section">
        <h2 className="mode-title">找不到頁面</h2>
        <p>抱歉，您所造訪的頁面不存在。</p>
        <Link to="/" className="btn-primary">
          回首頁
        </Link>
      </div>
    </PageLayout>
  );
}