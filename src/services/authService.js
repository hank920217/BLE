// Simple admin authentication service
//
// This service stores a flag in `sessionStorage` to remember if an admin
// is logged in. It uses a fixed username and password defined here. In
// a real system this logic would be replaced by calls to a backend or
// some other secure mechanism.

const ADMIN_SESSION_KEY = 'maho_admin_auth';
const ADMIN_USERNAME = 'admin';
const ADMIN_PASSWORD = '1234';

export function login(username, password) {
  if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
    sessionStorage.setItem(ADMIN_SESSION_KEY, 'true');
    return true;
  }
  return false;
}

export function logout() {
  sessionStorage.removeItem(ADMIN_SESSION_KEY);
}

export function isLoggedIn() {
  return sessionStorage.getItem(ADMIN_SESSION_KEY) === 'true';
}