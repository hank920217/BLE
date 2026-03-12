import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';

// Import global styles. Additional component styles are imported in their
// respective modules.
import './styles/globals.css';

// Create the React root and render the application
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// Register the service worker for PWA support. The service worker lives in
// the root of the build output (copied from `/public`). When running in
// development the registration will be skipped if not available.
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker
      .register('service-worker.js')
      .catch(err => {
        // eslint-disable-next-line no-console
        console.error('Service worker registration failed:', err);
      });
  });
}