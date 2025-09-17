<script setup>
import { ref, onMounted } from 'vue'
import { useConcertsStore } from '@/stores/concerts'
import { useArtistesStore } from '@/stores/artistes'

// Stores Pinia pour gérer les concerts et artistes
const concertsStore = useConcertsStore()
const artistesStore = useArtistesStore()

// État local pour les filtres
const styleFilter = ref('')

// Styles musicaux disponibles
const stylesDisponibles = ['Rock', 'Jazz', 'Electro', 'Pop', 'Classique', 'Rap', 'Reggae', 'Country']

// Charger les concerts et artistes au montage du composant
onMounted(async () => {
  await Promise.all([
    concertsStore.fetchConcerts(),
    artistesStore.fetchArtistes()
  ])
})

// Fonction pour appliquer les filtres
async function filtrerConcerts() {
  const filters = {}
  if (styleFilter.value) {
    filters.style = styleFilter.value
  }
  await concertsStore.fetchConcerts(filters)
}

// Fonction pour supprimer un concert
async function supprimerConcert(id) {
  if (confirm('Êtes-vous sûr de vouloir supprimer ce concert ?')) {
    try {
      await concertsStore.deleteConcert(id)
    } catch (error) {
      alert('Erreur lors de la suppression du concert')
    }
  }
}

// Fonction pour formater la date
function formaterDate(dateString) {
  const date = new Date(dateString)
  return date.toLocaleDateString('fr-FR', {
    day: '2-digit',
    month: '2-digit', 
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}

// Fonction pour obtenir la classe Bootstrap du style
function getStyleClass(style) {
  const styleClasses = {
    'Rock': 'bg-danger',
    'Jazz': 'bg-warning',
    'Electro': 'bg-info',
    'Pop': 'bg-success',
    'Classique': 'bg-secondary',
    'Rap': 'bg-dark',
    'Reggae': 'bg-success',
    'Country': 'bg-warning'
  }
  return styleClasses[style] || 'bg-primary'
}

// Fonction pour obtenir les noms des artistes d'un concert
function getArtistesNames(artistesIds) {
  if (!artistesIds || !Array.isArray(artistesIds) || artistesIds.length === 0) {
    return 'Aucun artiste programmé'
  }
  
  const noms = artistesIds.map(id => {
    const artiste = artistesStore.artistes.find(a => a.id === id)
    return artiste ? artiste.nom : `Artiste #${id}`
  })
  
  return noms.join(', ')
}
</script>

<template>
  <div class="concerts-view">
    <!-- Hero Section moderne -->
    <div class="hero-section">
      <div class="hero-content">
        <div class="hero-text">
          <h1 class="hero-title">
            Gérez vos événements musicaux
            <span class="highlight">avec style</span>
          </h1>
          <p class="hero-subtitle">
            Organisez des concerts inoubliables, gérez vos artistes et créez des expériences musicales uniques.
          </p>
          <div class="hero-actions">
            <router-link to="/concerts/nouveau" class="btn btn-outline-light btn-hero">
              <FontAwesome icon="plus" />
              Nouveau Concert
            </router-link>
            <router-link to="/artistes" class="btn btn-outline-secondary btn-hero">
              <FontAwesome icon="microphone" />
              Voir les Artistes
            </router-link>
          </div>
        </div>
        <div class="hero-stats">
          <div class="stat-card">
            <div class="stat-number">{{ concertsStore.concertCount }}</div>
            <div class="stat-label">Concert{{ concertsStore.concertCount > 1 ? 's' : '' }}</div>
            <div class="stat-icon">
              <FontAwesome icon="calendar-alt" />
            </div>
          </div>
          <div class="stat-card">
            <div class="stat-number">{{ artistesStore.artisteCount }}</div>
            <div class="stat-label">Artiste{{ artistesStore.artisteCount > 1 ? 's' : '' }}</div>
            <div class="stat-icon">
              <FontAwesome icon="microphone" />
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Filtres -->
    <div class="row mb-4">
      <div class="col-md-4">
        <label for="styleFilter" class="form-label">Filtrer par style musical :</label>
        <select 
          id="styleFilter" 
          v-model="styleFilter" 
          @change="filtrerConcerts"
          class="form-select"
        >
          <option value="">Tous les styles</option>
          <option v-for="style in stylesDisponibles" :key="style" :value="style">
            {{ style }}
          </option>
        </select>
      </div>
    </div>

    <!-- Message d'erreur -->
    <div v-if="concertsStore.error" class="alert alert-danger" role="alert">
      <FontAwesome icon="exclamation-triangle" class="me-2" />
      {{ concertsStore.error }}
    </div>

    <!-- Indicateur de chargement -->
    <div v-if="concertsStore.loading" class="text-center">
      <div class="spinner-border text-primary" role="status">
        <span class="visually-hidden">Chargement...</span>
      </div>
    </div>

    <!-- Liste des concerts -->
    <div v-else-if="concertsStore.concerts.length > 0" class="row">
      <div 
        v-for="concert in concertsStore.concerts" 
        :key="concert.id" 
        class="col-md-6 col-lg-4 mb-4"
      >
        <div class="card h-100">
          <div class="card-body">
            <h5 class="card-title">
              <FontAwesome icon="music" class="me-2" />
              {{ concert.nom }}
            </h5>
            
            <p class="card-text">
              <FontAwesome icon="map-marker" class="me-1" />
              {{ concert.lieu }}
              <br>
              <FontAwesome icon="calendar" class="me-1" />
              {{ formaterDate(concert.date) }}
              <br>
              <FontAwesome icon="euro" class="me-1" />
              {{ concert.prix }}€
              <br>
              <FontAwesome icon="microphone" class="me-1" />
              <small class="text-muted">{{ getArtistesNames(concert.artistesIds) }}</small>
            </p>
            
            <div class="mb-2">
              <span :class="['badge', getStyleClass(concert.style)]">
                {{ concert.style }}
              </span>
            </div>

            <!-- Compteur de jours restants (bonus) -->
            <div class="mb-2">
              <small class="text-muted">
                <FontAwesome icon="clock" class="me-1" />
                <span v-if="concertsStore.getJoursRestants(concert.date) > 0">
                  Dans {{ concertsStore.getJoursRestants(concert.date) }} jour(s)
                </span>
                <span v-else-if="concertsStore.getJoursRestants(concert.date) === 0">
                  Aujourd'hui !
                </span>
                <span v-else class="text-danger">
                  Terminé
                </span>
              </small>
            </div>

            <!-- Bouton voir détails -->
            <div class="mb-2" @click.stop>
              <router-link 
                :to="`/concerts/${concert.id}/detail`" 
                class="btn btn-outline-secondary btn-sm w-100"
              >
                <FontAwesome icon="eye" class="me-1" />
                Voir les détails
              </router-link>
            </div>

            <!-- Boutons d'action -->
            <div class="d-flex gap-2" @click.stop>
              <router-link 
                :to="`/concerts/${concert.id}/modifier`" 
                class="btn btn-outline-primary btn-sm flex-fill"
                title="Modifier le concert"
              >
                <FontAwesome icon="pen" class="me-1" />
                Modifier
              </router-link>
              <button 
                @click="supprimerConcert(concert.id)"
                class="btn btn-outline-danger btn-sm flex-fill"
                title="Supprimer le concert"
              >
                <FontAwesome icon="trash" class="me-1" />
                Supprimer
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Message si aucun concert -->
    <div v-else class="text-center">
      <div class="card">
        <div class="card-body">
          <h5 class="card-title">
            <FontAwesome icon="music" class="me-2" />
            Aucun concert trouvé
          </h5>
          <p class="card-text">
            Il n'y a actuellement aucun concert programmé.
          </p>
          <router-link to="/concerts/nouveau" class="btn btn-outline-light">
            <FontAwesome icon="plus" class="me-1" />
            Créer le premier concert
          </router-link>
        </div>
      </div>
    </div>

    <!-- Statistiques -->
    <div v-if="concertsStore.concerts.length > 0" class="mt-4">
      <div class="card bg-light">
        <div class="card-body text-center">
          <h6 class="card-title">
            <FontAwesome icon="chart-bar" class="me-2" />
            Statistiques
          </h6>
          <p class="card-text">
            <strong>{{ concertsStore.concertCount }}</strong> concert(s) au total
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Hero Section */
.hero-section {
  background: var(--surface-dark);
  backdrop-filter: blur(20px);
  border-radius: 24px;
  padding: 3rem 2rem;
  margin-bottom: 3rem;
  border: 1px solid rgba(255, 255, 255, 0.15);
  box-shadow: var(--shadow-xl);
}

.hero-content {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 3rem;
  align-items: center;
}

.hero-title {
  font-size: 3rem;
  font-weight: 700;
  color: white;
  margin-bottom: 1.5rem;
  line-height: 1.2;
}

.highlight {
  background: linear-gradient(135deg, #ec4899, #8b5cf6);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.hero-subtitle {
  font-size: 1.25rem;
  color: rgba(255, 255, 255, 0.8);
  margin-bottom: 2rem;
  line-height: 1.6;
  max-width: 500px;
}

.hero-actions {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
}

.btn-hero {
  padding: 1rem 2rem;
  font-size: 1.1rem;
  font-weight: 600;
  border-radius: 12px;
}

.hero-stats {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.stat-card {
  background: var(--surface-dark-hover);
  backdrop-filter: blur(10px);
  border-radius: 16px;
  padding: 1.5rem;
  text-align: center;
  border: 1px solid rgba(255, 255, 255, 0.2);
  position: relative;
  min-width: 150px;
  box-shadow: var(--shadow);
}

.stat-number {
  font-size: 2.5rem;
  font-weight: 700;
  color: white;
  margin-bottom: 0.5rem;
}

.stat-label {
  font-size: 0.875rem;
  color: rgba(255, 255, 255, 0.8);
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.stat-icon {
  position: absolute;
  top: 1rem;
  right: 1rem;
  font-size: 1.25rem;
  color: rgba(255, 255, 255, 0.4);
}

/* Cartes de concerts modernes */
.card {
  border-radius: 16px;
  border: none;
  background: white;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
  overflow: hidden;
}

.card:hover {
  transform: translateY(-8px);
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
}

.card-body {
  padding: 1.5rem;
}

.card-title {
  font-size: 1.25rem;
  font-weight: 600;
  color: #1f2937;
  margin-bottom: 1rem;
}

.card-text {
  color: #6b7280;
  line-height: 1.6;
  margin-bottom: 1rem;
}

/* Filtres modernes */
.form-label {
  font-weight: 600;
  color: white;
  margin-bottom: 0.5rem;
}

.form-select {
  background: var(--surface);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.3);
  color: var(--gray-800);
  border-radius: 12px;
  box-shadow: var(--shadow);
}

.form-select option {
  background: #374151;
  color: white;
}

/* Badges avec gradients */
.badge {
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-weight: 500;
  font-size: 0.875rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: white;
}

/* Messages et alerts */
.alert {
  border-radius: 12px;
  border: none;
  backdrop-filter: blur(10px);
}

.alert-danger {
  background: var(--danger-light);
  color: var(--danger);
  border: 1px solid var(--danger);
  box-shadow: var(--shadow);
}

/* Boutons dans les cartes */
.d-flex.gap-2 {
  gap: 0.5rem !important;
}

.btn-sm {
  padding: 0.6rem 1rem;
  font-size: 0.875rem;
  border-radius: 8px;
  font-weight: 500;
  transition: all 0.2s ease;
}

.btn-outline-primary:hover {
  background-color: #0d6efd;
  border-color: #0d6efd;
  transform: translateY(-1px);
}

.btn-outline-danger:hover {
  background-color: #dc3545;
  border-color: #dc3545;
  transform: translateY(-1px);
}

.flex-fill {
  flex: 1;
}

/* Responsive */
@media (max-width: 768px) {
  .hero-content {
    grid-template-columns: 1fr;
    text-align: center;
  }
  
  .hero-title {
    font-size: 2rem;
  }
  
  .hero-stats {
    flex-direction: row;
    justify-content: center;
  }
  
  .hero-actions {
    justify-content: center;
  }
}

@media (max-width: 640px) {
  .hero-section {
    padding: 2rem 1rem;
  }
  
  .hero-stats {
    flex-direction: column;
  }
}
</style>
