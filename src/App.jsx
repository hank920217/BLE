import React from "react";
import { HashRouter, Routes, Route } from "react-router-dom";

import UserPage from "./pages/UserPage.jsx";
import AdminLoginPage from "./pages/AdminLoginPage.jsx";
import AdminPage from "./pages/AdminPage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";

import { BluetoothProvider } from "./context/BluetoothContext.jsx";
import { ModalProvider } from "./context/ModalContext.jsx";
import { AdminAuthProvider } from "./context/AdminAuthContext.jsx";
import { LogProvider } from "./context/LogContext.jsx";

import ModalRoot from "./components/modal/ModalRoot.jsx";
import ProtectedRoute from "./components/auth/ProtectedRoute.jsx";

function App() {
  return (
    <AdminAuthProvider>
      <LogProvider>
        <ModalProvider>
          <BluetoothProvider>
            <HashRouter>
              <Routes>
                <Route path="/" element={<UserPage />} />
                <Route path="/admin-login" element={<AdminLoginPage />} />
                <Route element={<ProtectedRoute />}>
                  <Route path="/admin" element={<AdminPage />} />
                </Route>
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
              <ModalRoot />
            </HashRouter>
          </BluetoothProvider>
        </ModalProvider>
      </LogProvider>
    </AdminAuthProvider>
  );
}

export default App;
