// Serveur Express pour l'API de gestion des concerts et artistes
// Utilise Express.js pour créer une API REST
// Stockage des données dans des fichiers JSON avec fs-extra pour la manipulation

const express = require('express');
const cors = require('cors');
const fs = require('fs-extra');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3001;

// Configuration des middlewares
app.use(cors()); // Permet les requêtes cross-origin depuis le frontend Vue.js
app.use(express.json()); // Parse automatiquement le JSON dans les requêtes

// Chemins vers les fichiers de données JSON
const CONCERTS_FILE = path.join(__dirname, 'data', 'concerts.json');
const ARTISTES_FILE = path.join(__dirname, 'data', 'artistes.json');

// Fonctions utilitaires pour lire et écrire les fichiers JSON
const readJsonFile = async (filePath) => {
  try {
    const data = await fs.readJson(filePath);
    return data;
  } catch (error) {
    console.error(`Erreur lors de la lecture du fichier ${filePath}:`, error);
    throw error;
  }
};

const writeJsonFile = async (filePath, data) => {
  try {
    await fs.writeJson(filePath, data, { spaces: 2 });
  } catch (error) {
    console.error(`Erreur lors de l'écriture du fichier ${filePath}:`, error);
    throw error;
  }
};

// Génération automatique d'ID pour les nouveaux éléments
const generateId = (items) => {
  return items.length > 0 ? Math.max(...items.map(item => item.id)) + 1 : 1;
};

// ========== ROUTES API POUR LES CONCERTS ==========

// GET /api/concerts - Récupérer tous les concerts avec filtres optionnels
app.get('/api/concerts', async (req, res) => {
  try {
    const data = await readJsonFile(CONCERTS_FILE);
    let concerts = data.concerts;

    // Filtrage par style musical
    if (req.query.style) {
      concerts = concerts.filter(concert => 
        concert.style.toLowerCase() === req.query.style.toLowerCase()
      );
    }

    // Filtrage par artiste (ID)
    if (req.query.artiste) {
      const artisteId = parseInt(req.query.artiste);
      concerts = concerts.filter(concert => 
        concert.artistesIds && concert.artistesIds.includes(artisteId)
      );
    }

    res.json(concerts);
  } catch (error) {
    res.status(500).json({ error: 'Erreur lors de la récupération des concerts' });
  }
});

// GET /api/concerts/:id - Récupérer un concert spécifique par son ID
app.get('/api/concerts/:id', async (req, res) => {
  try {
    const data = await readJsonFile(CONCERTS_FILE);
    const concert = data.concerts.find(c => c.id === parseInt(req.params.id));
    
    if (!concert) {
      return res.status(404).json({ error: 'Concert non trouvé' });
    }
    
    res.json(concert);
  } catch (error) {
    res.status(500).json({ error: 'Erreur lors de la récupération du concert' });
  }
});

// POST /api/concerts - Créer un nouveau concert
app.post('/api/concerts', async (req, res) => {
  try {
    const data = await readJsonFile(CONCERTS_FILE);
    const nouveauConcert = {
      id: generateId(data.concerts),
      ...req.body,
      artistesIds: req.body.artistesIds || []
    };
    
    data.concerts.push(nouveauConcert);
    await writeJsonFile(CONCERTS_FILE, data);
    
    res.status(201).json(nouveauConcert);
  } catch (error) {
    res.status(500).json({ error: 'Erreur lors de la création du concert' });
  }
});

// PUT /api/concerts/:id - Modifier un concert existant
app.put('/api/concerts/:id', async (req, res) => {
  try {
    const data = await readJsonFile(CONCERTS_FILE);
    const index = data.concerts.findIndex(c => c.id === parseInt(req.params.id));
    
    if (index === -1) {
      return res.status(404).json({ error: 'Concert non trouvé' });
    }
    
    data.concerts[index] = {
      ...data.concerts[index],
      ...req.body,
      id: parseInt(req.params.id) // Préserver l'ID original
    };
    
    await writeJsonFile(CONCERTS_FILE, data);
    res.json(data.concerts[index]);
  } catch (error) {
    res.status(500).json({ error: 'Erreur lors de la modification du concert' });
  }
});

// DELETE /api/concerts/:id - Supprimer un concert
app.delete('/api/concerts/:id', async (req, res) => {
  try {
    const data = await readJsonFile(CONCERTS_FILE);
    const index = data.concerts.findIndex(c => c.id === parseInt(req.params.id));
    
    if (index === -1) {
      return res.status(404).json({ error: 'Concert non trouvé' });
    }
    
    data.concerts.splice(index, 1);
    await writeJsonFile(CONCERTS_FILE, data);
    
    res.status(204).send(); // Pas de contenu à retourner
  } catch (error) {
    res.status(500).json({ error: 'Erreur lors de la suppression du concert' });
  }
});

// ========== ROUTES API POUR LES ARTISTES ==========

// GET /api/artistes - Récupérer tous les artistes avec filtre optionnel par genre
app.get('/api/artistes', async (req, res) => {
  try {
    const data = await readJsonFile(ARTISTES_FILE);
    let artistes = data.artistes;

    // Filtrage par genre musical
    if (req.query.genre) {
      artistes = artistes.filter(artiste => 
        artiste.genre.toLowerCase() === req.query.genre.toLowerCase()
      );
    }

    res.json(artistes);
  } catch (error) {
    res.status(500).json({ error: 'Erreur lors de la récupération des artistes' });
  }
});

// GET /api/artistes/:id - Récupérer un artiste spécifique par son ID
app.get('/api/artistes/:id', async (req, res) => {
  try {
    const data = await readJsonFile(ARTISTES_FILE);
    const artiste = data.artistes.find(a => a.id === parseInt(req.params.id));
    
    if (!artiste) {
      return res.status(404).json({ error: 'Artiste non trouvé' });
    }
    
    res.json(artiste);
  } catch (error) {
    res.status(500).json({ error: 'Erreur lors de la récupération de l\'artiste' });
  }
});

// POST /api/artistes - Créer un nouvel artiste
app.post('/api/artistes', async (req, res) => {
  try {
    const data = await readJsonFile(ARTISTES_FILE);
    const nouvelArtiste = {
      id: generateId(data.artistes),
      ...req.body
    };
    
    data.artistes.push(nouvelArtiste);
    await writeJsonFile(ARTISTES_FILE, data);
    
    res.status(201).json(nouvelArtiste);
  } catch (error) {
    res.status(500).json({ error: 'Erreur lors de la création de l\'artiste' });
  }
});

// PUT /api/artistes/:id - Modifier un artiste existant
app.put('/api/artistes/:id', async (req, res) => {
  try {
    const data = await readJsonFile(ARTISTES_FILE);
    const index = data.artistes.findIndex(a => a.id === parseInt(req.params.id));
    
    if (index === -1) {
      return res.status(404).json({ error: 'Artiste non trouvé' });
    }
    
    data.artistes[index] = {
      ...data.artistes[index],
      ...req.body,
      id: parseInt(req.params.id) // Préserver l'ID original
    };
    
    await writeJsonFile(ARTISTES_FILE, data);
    res.json(data.artistes[index]);
  } catch (error) {
    res.status(500).json({ error: 'Erreur lors de la modification de l\'artiste' });
  }
});

// DELETE /api/artistes/:id - Supprimer un artiste
app.delete('/api/artistes/:id', async (req, res) => {
  try {
    const data = await readJsonFile(ARTISTES_FILE);
    const index = data.artistes.findIndex(a => a.id === parseInt(req.params.id));
    
    if (index === -1) {
      return res.status(404).json({ error: 'Artiste non trouvé' });
    }
    
    data.artistes.splice(index, 1);
    await writeJsonFile(ARTISTES_FILE, data);
    
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: 'Erreur lors de la suppression de l\'artiste' });
  }
});

// Route de test pour vérifier que l'API fonctionne
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'API Concerts & Artistes fonctionnelle' });
});

// Démarrage du serveur
app.listen(PORT, () => {
  console.log(`   Serveur API démarré sur http://localhost:${PORT}`);
  console.log(`   Routes disponibles :`);
  console.log(`   GET    /api/concerts`);
  console.log(`   POST   /api/concerts`);
  console.log(`   GET    /api/concerts/:id`);
  console.log(`   PUT    /api/concerts/:id`);
  console.log(`   DELETE /api/concerts/:id`);
  console.log(`   GET    /api/artistes`);
  console.log(`   POST   /api/artistes`);
  console.log(`   GET    /api/artistes/:id`);
  console.log(`   PUT    /api/artistes/:id`);
  console.log(`   DELETE /api/artistes/:id`);
});
