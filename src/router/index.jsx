import React from 'react';
import { useRoutes } from 'react-router-dom';

import UserPage from '../pages/UserPage.jsx';
import AdminLoginPage from '../pages/AdminLoginPage.jsx';
import AdminPage from '../pages/AdminPage.jsx';
import NotFoundPage from '../pages/NotFoundPage.jsx';
import ProtectedRoute from '../components/auth/ProtectedRoute.jsx';

// Define all routes in a single configuration. This file isn't used
// directly in App but demonstrates how to configure routes for use with
// `useRoutes` if desired. Keeping it separate makes it easy to expand
// the route table later without cluttering App.jsx.
const routesConfig = [
  {
    path: '/',
    element: <UserPage />
  },
  {
    path: '/admin-login',
    element: <AdminLoginPage />
  },
  {
    element: <ProtectedRoute />,
    children: [
      {
        path: '/admin',
        element: <AdminPage />
      }
    ]
  },
  {
    path: '*',
    element: <NotFoundPage />
  }
];

// Router component that returns route elements built from the config.
export default function Router() {
  return useRoutes(routesConfig);
}