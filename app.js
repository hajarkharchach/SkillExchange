// Configuration API
const API_URL = 'http://localhost:3000/api';

// Vérifier si l'utilisateur est connecté
function isAuthenticated() {
  const token = localStorage.getItem('token');
  return token !== null;
}

// Rediriger vers login si non authentifié
function requireAuth() {
  if (!isAuthenticated()) {
    window.location.href = 'login.html';
  }
}

// Récupérer le token
function getToken() {
  return localStorage.getItem('token');
}

// Récupérer l'utilisateur courant
function getCurrentUser() {
  return JSON.parse(localStorage.getItem('user') || '{}');
}

// Fonction de déconnexion
function logout() {
  localStorage.clear();
  window.location.href = 'login.html';
}

// Requête API authentifiée
async function apiRequest(endpoint, options = {}) {
  const token = getToken();
  
  const defaultOptions = {
    headers: {
      'Content-Type': 'application/json',
      ...(token && { 'Authorization': `Bearer ${token}` })
    }
  };
  
  const response = await fetch(`${API_URL}${endpoint}`, {
    ...defaultOptions,
    ...options,
    headers: { ...defaultOptions.headers, ...options.headers }
  });
  
  const data = await response.json();
  
  if (!response.ok) {
    throw new Error(data.message || 'Erreur serveur');
  }
  
  return data;
}

// Exporter les fonctions (disponibles globalement)
window.SkillSwap = {
  isAuthenticated,
  requireAuth,
  getToken,
  getCurrentUser,
  logout,
  apiRequest,
  API_URL
};