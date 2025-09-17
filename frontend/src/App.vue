<script setup>
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
  <div id="app">
    <!-- Navigation moderne -->
    <nav class="modern-nav">
      <div class="nav-container">
        <RouterLink class="nav-brand" to="/">
          <div class="brand-icon">
            <FontAwesome icon="music" />
          </div>
          <span class="brand-text">MusicEvents</span>
        </RouterLink>
        
        <div class="nav-links">
          <RouterLink to="/" class="nav-link" exact-active-class="active">
            <FontAwesome icon="calendar-alt" />
            <span>Concerts</span>
          </RouterLink>
          <RouterLink to="/artistes" class="nav-link" exact-active-class="active">
            <FontAwesome icon="microphone" />
            <span>Artistes</span>
          </RouterLink>
        </div>
      </div>
    </nav>

    <!-- Contenu principal -->
    <main class="main-content">
      <RouterView />
    </main>
  </div>
</template>

<style>
/* Reset et variables CSS */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

:root {
  /* Palette accessible WCAG AA - Thème violet foncé */
  --primary: #6366f1;           /* Indigo lumineux pour contraste */
  --primary-dark: #4338ca;      /* Indigo foncé */
  --primary-light: #e0e7ff;     /* Indigo très clair */
  --secondary: #f59e0b;         /* Orange/doré pour contraste */
  --secondary-light: #fef3c7;   /* Orange très clair */
  --accent: #10b981;            /* Vert émeraude */
  --accent-light: #d1fae5;      /* Vert très clair */
  
  /* Couleurs fonctionnelles */
  --success: #047857;           /* Vert foncé pour contraste */
  --success-light: #d1fae5;     /* Vert clair */
  --warning: #d97706;           /* Orange foncé */
  --warning-light: #fed7aa;     /* Orange clair */
  --danger: #dc2626;            /* Rouge foncé */
  --danger-light: #fecaca;      /* Rouge clair */
  --info: #0369a1;             /* Bleu foncé */
  --info-light: #dbeafe;       /* Bleu clair */
  
  /* Nuances de gris accessibles */
  --white: #ffffff;
  --gray-50: #f8fafc;
  --gray-100: #f1f5f9;
  --gray-200: #e2e8f0;
  --gray-300: #cbd5e1;
  --gray-400: #94a3b8;
  --gray-500: #64748b;
  --gray-600: #475569;
  --gray-700: #334155;
  --gray-800: #1e293b;
  --gray-900: #0f172a;
  
  /* Couleurs de surface pour fond violet foncé */
  --surface: rgba(255, 255, 255, 0.98);
  --surface-hover: rgba(255, 255, 255, 1);
  --surface-dark: rgba(255, 255, 255, 0.1);
  --surface-dark-hover: rgba(255, 255, 255, 0.15);
  --overlay: rgba(26, 11, 61, 0.8);
  --overlay-light: rgba(26, 11, 61, 0.05);
  
  /* Propriétés de design */
  --border-radius: 16px;
  --border-radius-sm: 8px;
  --border-radius-lg: 24px;
  --shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
  --shadow-lg: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
  --shadow-xl: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
}

body {
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  background: linear-gradient(135deg, #2d1b69 0%, #1a0b3d 100%);
  min-height: 100vh;
  color: var(--gray-800);
}

#app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

/* Navigation moderne et fixe */
.modern-nav {
  background: var(--white);
  border-bottom: 1px solid var(--gray-200);
  padding: 1rem 0;
  position: sticky;
  top: 0;
  z-index: 9999;
  box-shadow: var(--shadow-lg);
}

.nav-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.nav-brand {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  text-decoration: none;
  color: var(--gray-800);
  font-weight: 700;
  font-size: 1.25rem;
  transition: all 0.3s ease;
}

.nav-brand:hover {
  color: var(--primary);
  transform: translateY(-1px);
}

.brand-icon {
  width: 40px;
  height: 40px;
  background: linear-gradient(135deg, var(--primary), var(--secondary));
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.25rem;
  color: var(--white);
  box-shadow: var(--shadow);
}

.brand-text {
  color: var(--gray-800);
  font-weight: 700;
}

.nav-links {
  display: flex;
  gap: 2rem;
}

.nav-link {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1.5rem;
  border-radius: var(--border-radius-sm);
  text-decoration: none;
  color: var(--gray-600);
  font-weight: 500;
  transition: all 0.3s ease;
  position: relative;
}

.nav-link:hover {
  color: var(--primary);
  background: var(--primary-light);
  transform: translateY(-2px);
  box-shadow: var(--shadow);
}

.nav-link.active {
  color: var(--primary);
  background: var(--primary-light);
  font-weight: 600;
  box-shadow: var(--shadow);
}

.nav-link.active::before {
  content: '';
  position: absolute;
  bottom: -1rem;
  left: 50%;
  transform: translateX(-50%);
  width: 4px;
  height: 4px;
  background: var(--primary);
  border-radius: 50%;
}

/* Contenu principal */
.main-content {
  flex: 1;
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
  width: 100%;
}

/* Styles globaux pour les cartes */
.card {
  background: var(--white);
  border-radius: var(--border-radius);
  box-shadow: var(--shadow);
  border: none;
  transition: all 0.3s ease;
  overflow: hidden;
}

.card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-lg);
}

.card-body {
  padding: 1.5rem;
}

/* Styles pour les boutons accessibles */
.btn {
  font-weight: 600;
  border-radius: var(--border-radius-sm);
  transition: all 0.3s ease;
  border: none;
  padding: 0.75rem 1.5rem;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  text-decoration: none;
  cursor: pointer;
  box-shadow: var(--shadow);
}

.btn:focus {
  outline: 3px solid var(--primary-light);
  outline-offset: 2px;
}

.btn-primary {
  background: var(--primary);
  color: var(--white);
}

.btn-primary:hover {
  background: var(--primary-dark);
  color: var(--white);
  transform: translateY(-2px);
  box-shadow: var(--shadow-lg);
}

.btn-outline-primary {
  border: 2px solid var(--primary);
  color: var(--primary);
  background: var(--white);
}

.btn-outline-primary:hover {
  background: var(--primary);
  color: var(--white);
  transform: translateY(-2px);
  box-shadow: var(--shadow-lg);
}

.btn-outline-danger {
  border: 2px solid var(--danger);
  color: var(--danger);
  background: var(--white);
}

.btn-outline-danger:hover {
  background: var(--danger);
  color: var(--white);
  transform: translateY(-2px);
  box-shadow: var(--shadow-lg);
}

.btn-outline-secondary {
  border: 2px solid var(--gray-400);
  color: var(--gray-700);
  background: var(--white);
}

.btn-outline-secondary:hover {
  background: var(--gray-700);
  color: var(--white);
  transform: translateY(-2px);
  box-shadow: var(--shadow-lg);
}

.btn-sm {
  padding: 0.5rem 1rem;
  font-size: 0.875rem;
  border-radius: var(--border-radius-sm);
}

.btn-outline-info {
  border: 2px solid var(--info);
  color: var(--info);
  background: var(--white);
}

.btn-outline-info:hover {
  background: var(--info);
  color: var(--white);
  transform: translateY(-2px);
  box-shadow: var(--shadow-lg);
}

/* Badges modernes */
.badge {
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-weight: 500;
  font-size: 0.875rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.bg-danger { background: linear-gradient(135deg, #ef4444, #dc2626) !important; }
.bg-warning { background: linear-gradient(135deg, #f59e0b, #d97706) !important; }
.bg-info { background: linear-gradient(135deg, #06b6d4, #0891b2) !important; }
.bg-success { background: linear-gradient(135deg, #10b981, #059669) !important; }
.bg-primary { background: linear-gradient(135deg, var(--primary), var(--primary-dark)) !important; }
.bg-secondary { background: linear-gradient(135deg, #6b7280, #4b5563) !important; }
.bg-dark { background: linear-gradient(135deg, #374151, #1f2937) !important; }

/* Formulaires modernes */
.form-control {
  border: 2px solid var(--gray-200);
  border-radius: var(--border-radius-sm);
  padding: 0.75rem 1rem;
  transition: all 0.3s ease;
  font-weight: 400;
}

.form-control:focus {
  border-color: var(--primary);
  box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1);
  outline: none;
}

.form-select {
  border: 2px solid var(--gray-200);
  border-radius: var(--border-radius-sm);
  padding: 0.75rem 1rem;
  transition: all 0.3s ease;
}

.form-select:focus {
  border-color: var(--primary);
  box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1);
  outline: none;
}

/* Responsive */
@media (max-width: 768px) {
  .nav-container {
    padding: 0 1rem;
  }
  
  .nav-links {
    gap: 1rem;
  }
  
  .nav-link span {
    display: none;
  }
  
  .main-content {
    padding: 1rem;
  }
}

/* Scrollbar personnalisée */
::-webkit-scrollbar {
  width: 8px;
}

::-webkit-scrollbar-track {
  background: var(--gray-100);
}

::-webkit-scrollbar-thumb {
  background: var(--gray-300);
  border-radius: 4px;
}

::-webkit-scrollbar-thumb:hover {
  background: var(--gray-400);
}
</style>
