import React from 'react';
import Header from './Header.jsx';
import '../../styles/layout.css';

// PageLayout composes the Header and a main content area. Use this
// component to wrap pages so that they share the same basic layout.
export default function PageLayout({ children }) {
  return (
    <div className="page-layout">
      <Header />
      <main className="page-content">{children}</main>
    </div>
  );
}