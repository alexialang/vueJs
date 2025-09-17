# Projet Vue.js - Gestion des Concerts et Artistes LANG Alexia DFS GROUPE 1

Un projet fullstack avec Vue.js (frontend) et Express.js (backend) pour la gestion des concerts et artistes.

## Prérequis

- **Node.js** version 20.19.0+ ou 22.12.0+ (voir `engines` dans package.json)
- **npm** (inclus avec Node.js)
- **nvm** (recommandé pour gérer les versions de Node.js)

##  Installation et lancement rapide

### Pour le professeur/correcteur :

```bash
# 1. Cloner et naviguer dans le projet
git clone <url-du-repo>
cd vueJs

# 2. Configuration des variables d'environnemen
cp frontend/env.example frontend/.env
cp backend/env.example backend/.env

# 3. Installer les dépendances
npm run install-all

# 4. Lancer le projet complet
npm run dev
```

### Installation manuelle (si nécessaire) :

```bash
# Backend
cd backend
npm install
npm start
# Le serveur API démarre sur http://localhost:3001

# Frontend (dans un nouveau terminal)
cd frontend
npm install
npm run dev
# L'application Vue.js démarre sur http://localhost:5173
```

##  Structure du projet

```
vueJs/
├── backend/                    # API Express.js
│   ├── data/                  # Données JSON
│   │   ├── concerts.json
│   │   └── artistes.json
│   ├── server.js              # Serveur Express
│   └── package.json
├── frontend/                   # Application Vue.js
│   ├── src/
│   │   ├── components/        # Composants Vue
│   │   ├── views/            # Pages/vues
│   │   ├── stores/           # État Pinia
│   │   └── router/           # Configuration du routeur
│   └── package.json
├── bruno-collection/          # Tests API avec Bruno
│   ├── Concerts/             # Tests CRUD concerts
│   ├── Artistes/             # Tests CRUD artistes
│   └── Test Data/            # Données de test
└── package.json              # Scripts globaux
```

##  Tests avec Bruno

### Ouvrir la collection Bruno :
1. Installer Bruno IDE : https://www.usebruno.com/
2. "Open Collection" → sélectionner `bruno-collection/`
3. Choisir l'environnement "Local"
4. S'assurer que le backend tourne sur http://localhost:3001

### Tests disponibles :
- **Concerts** : 8 tests CRUD complets
- **Artistes** : 7 tests CRUD complets  
- **Données d'exemple** : 3 jeux de test

##  Configuration

### Variables d'environnement

Le projet utilise des fichiers `.env` pour la configuration :

**Frontend** (`frontend/.env`) :
```env
# URL de l'API backend
VITE_API_BASE_URL=your_api_url_here

# Timeout des requêtes (en millisecondes)
VITE_API_TIMEOUT=5000

# Informations de l'application
VITE_APP_NAME=your_app_name
VITE_APP_VERSION=1.0.0
```

**Backend** (`backend/.env`) :
```env
# Port du serveur
PORT=your_port_here

# Environnement (development/production)
NODE_ENV=development

# Version de l'API
API_VERSION=v1
```

### Fichiers d'exemple
- `frontend/env.example` → Renommer en `.env` et adapter les valeurs
- `backend/env.example` → Renommer en `.env` et adapter les valeurs

**Sécurité** : Les fichiers `.env` contiennent des informations sensibles et ne doivent jamais être versionnés. Ils sont inclus dans `.gitignore`.

##  Captures d'écran de l'application

### Vue d'accueil
![Page d'accueil](docs/images/home-view.png)
*Vue principale de l'application avec présentation générale*

### Gestion des artistes
![Liste des artistes](docs/images/artistes-list-view.png)
*Vue liste de tous les artistes avec fonctionnalités de recherche et filtrage*


##  URLs

- **Frontend** : http://localhost:5173
- **Backend API** : http://localhost:3001
- **API Health** : http://localhost:3001/api/health

##  API Endpoints

### Concerts
- `GET /api/concerts` - Liste tous les concerts
- `GET /api/concerts/:id` - Concert par ID
- `POST /api/concerts` - Créer un concert
- `PUT /api/concerts/:id` - Modifier un concert
- `DELETE /api/concerts/:id` - Supprimer un concert

### Artistes
- `GET /api/artistes` - Liste tous les artistes
- `GET /api/artistes/:id` - Artiste par ID
- `POST /api/artistes` - Créer un artiste
- `PUT /api/artistes/:id` - Modifier un artiste
- `DELETE /api/artistes/:id` - Supprimer un artiste

## Technologies utilisées

### Frontend
- **Vue.js 3** - Framework progressif
- **Vue Router** - Routage SPA
- **Pinia** - Gestion d'état
- **Bootstrap 5** - Framework CSS
- **Axios** - Client HTTP
- **Vite** - Build tool

### Backend
- **Express.js** - Framework web Node.js
- **CORS** - Cross-origin resource sharing
- **fs-extra** - Manipulation fichiers JSON

## Scripts disponibles

```bash
# Scripts globaux (racine du projet)
npm run install-all    # Installe toutes les dépendances
npm run dev           # Lance frontend + backend
npm run start-backend # Lance seulement le backend
npm run start-frontend # Lance seulement le frontend

# Frontend uniquement
cd frontend
npm run dev          # Serveur de développement

# Backend uniquement  
cd backend
npm start           # Lance le serveur
npm run dev         # Lance avec nodemon (auto-reload)
```

## Dépannage

### Erreur de version Node.js
Si vous avez une erreur liée à la version de Node.js, assurez-vous d'avoir Node.js 20.19.0+ ou 22.12.0+

### Problème d'installation
```bash
# Nettoyer et réinstaller
rm -rf node_modules package-lock.json
npm install
```
