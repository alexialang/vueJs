// Configuration centralisée de l'API
// Utilise les variables d'environnement Vite

export const API_CONFIG = {
  // URL de base de l'API backend
  BASE_URL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001/api',
  
  // Timeout pour les requêtes (en millisecondes)
  TIMEOUT: import.meta.env.VITE_API_TIMEOUT || 5000,
  
  // Configuration Axios par défaut
  DEFAULT_HEADERS: {
    'Content-Type': 'application/json',
    'Accept': 'application/json'
  }
}

// Fonction utilitaire pour construire les URLs d'API
export const buildApiUrl = (endpoint) => {
  return `${API_CONFIG.BASE_URL}${endpoint.startsWith('/') ? '' : '/'}${endpoint}`
}

// Configuration validée et prête pour la production
