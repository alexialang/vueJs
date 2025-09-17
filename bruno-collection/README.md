# Collection Bruno - API Concerts & Artistes

Cette collection Bruno contient tous les tests pour l'API de gestion des concerts et artistes.

##  Structure de la collection

```
bruno-collection/
├── bruno.json                     # Configuration de la collection
├── environments/                  # Environnements
│   └── Local.bru                 # Variables pour développement local
├── Concerts/                     # Tests pour l'API concerts
│   ├── 01 - Health Check.bru
│   ├── 02 - GET All Concerts.bru
│   ├── 03 - GET Concert by ID.bru
│   ├── 04 - POST Create Concert.bru
│   ├── 05 - PUT Update Concert.bru
│   ├── 06 - DELETE Concert.bru
│   ├── 07 - GET Concert with Filters.bru
│   └── 08 - GET Concert Not Found.bru
├── Artistes/                     # Tests pour l'API artistes
│   ├── 01 - GET All Artistes.bru
│   ├── 02 - GET Artiste by ID.bru
│   ├── 03 - POST Create Artiste.bru
│   ├── 04 - PUT Update Artiste.bru
│   ├── 05 - DELETE Artiste.bru
│   ├── 06 - GET Artistes with Filter.bru
│   └── 07 - GET Artiste Not Found.bru
└── Test Data/                    # Données d'exemple pour les tests
    ├── Sample Concert Data.bru
    ├── Sample Artiste Data.bru
    └── Complex Concert with Relations.bru
```

##  Comment utiliser cette collection

### 1. Ouvrir la collection dans Bruno

1. Lancez Bruno IDE
2. Cliquez sur "Open Collection"
3. Sélectionnez le dossier `bruno-collection`

### 2. Configurer l'environnement

1. Dans Bruno, sélectionnez l'environnement "Local" dans la barre d'outils
2. Assurez-vous que votre serveur backend fonctionne sur `http://localhost:3001`
3. L'environnement Local est configuré avec les bonnes variables pour votre développement

### 3. Lancer le serveur backend

```bash
cd backend
npm install
npm start
```

### 4. Exécuter les tests

#### Tests individuels
- Cliquez sur n'importe quelle requête pour l'exécuter individuellement
- Vérifiez les résultats dans l'onglet "Response"
- Les tests automatiques s'exécutent et affichent leurs résultats

#### Tests en série (recommandé)
1. **Commencez par les tests Health Check** pour vérifier que l'API fonctionne
2. **Testez les opérations READ** (GET) d'abord
3. **Puis les opérations CREATE** (POST)
4. **Ensuite UPDATE** (PUT) 
5. **Enfin DELETE** pour nettoyer

## Ordre d'exécution recommandé

### Pour les concerts :
1. `Health Check` - Vérifier que l'API fonctionne
2. `GET All Concerts` - Lister tous les concerts
3. `GET Concert by ID` - Récupérer un concert spécifique
4. `POST Create Concert` - Créer un nouveau concert (stocke l'ID dans une variable)
5. `PUT Update Concert` - Modifier le concert créé
6. `DELETE Concert` - Supprimer le concert de test
7. `GET Concert with Filters` - Tester les filtres
8. `GET Concert Not Found` - Tester les erreurs 404

### Pour les artistes :
Suivez le même ordre avec les requêtes dans le dossier `Artistes/`

##  Variables disponibles

### Variables d'environnement
- `baseUrl` : URL de base de votre API
- `apiPrefix` : Préfixe des routes API (/api)

### Variables dynamiques (générées pendant les tests)
- `newConcertId` : ID du concert créé pendant les tests
- `newArtisteId` : ID de l'artiste créé pendant les tests

## Tests automatiques inclus

Chaque requête inclut des tests automatiques qui vérifient :
- **Status codes** corrects (200, 201, 204, 404)
- **Structure des données** retournées
- **Validation des propriétés** requises
- **Cohérence des données** après les opérations CRUD

## Intégration Git

Cette collection Bruno est versionnée avec votre projet. Chaque modification des tests sera trackée par Git, permettant :
- **Historique** des modifications des tests
- **Collaboration** d'équipe sur les tests API
- **Synchronisation** entre développeurs
- **Rollback** en cas de problème

##  Dépannage

### Erreur de connexion
- Vérifiez que le serveur backend est démarré
- Vérifiez l'URL dans l'environnement Local
- Vérifiez les ports (3001 par défaut)

### Tests qui échouent
- Assurez-vous que les données de base existent
- Exécutez d'abord les requêtes GET pour vérifier l'état des données
- Vérifiez les logs du serveur backend

### Variables non définies
- Exécutez d'abord les requêtes POST qui définissent les variables
- Vérifiez que les tests se déroulent dans l'ordre correct
