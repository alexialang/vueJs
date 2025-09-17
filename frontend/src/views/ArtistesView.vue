<script setup>
import { ref, onMounted } from 'vue'
import { useArtistesStore } from '@/stores/artistes'

// Store Pinia pour gérer les artistes
const artistesStore = useArtistesStore()

// État local pour les filtres
const genreFilter = ref('')

// Genres musicaux disponibles
const genresDisponibles = ['Rock', 'Jazz', 'Electro', 'Pop', 'Classique', 'Rap', 'Reggae', 'Country']

// Charger les artistes au montage du composant
onMounted(async () => {
  await artistesStore.fetchArtistes()
})

// Fonction pour appliquer les filtres
async function filtrerArtistes() {
  const filters = {}
  if (genreFilter.value) {
    filters.genre = genreFilter.value
  }
  await artistesStore.fetchArtistes(filters)
}

// Fonction pour supprimer un artiste
async function supprimerArtiste(id) {
  if (confirm('Êtes-vous sûr de vouloir supprimer cet artiste ?')) {
    try {
      await artistesStore.deleteArtiste(id)
    } catch (error) {
      alert('Erreur lors de la suppression de l\'artiste')
    }
  }
}

// Fonction pour obtenir la classe Bootstrap du genre
function getGenreClass(genre) {
  const genreClasses = {
    'Rock': 'bg-danger',
    'Jazz': 'bg-warning',
    'Electro': 'bg-info',
    'Pop': 'bg-success',
    'Classique': 'bg-secondary',
    'Rap': 'bg-dark',
    'Reggae': 'bg-success',
    'Country': 'bg-warning'
  }
  return genreClasses[genre] || 'bg-primary'
}
</script>

<template>
  <div class="artistes-view">
    <!-- En-tête -->
    <div class="d-flex justify-content-between align-items-center mb-4">
      <h1 class="text-white">
        <FontAwesome icon="microphone" class="me-2" />
        Liste des Artistes
      </h1>
      <router-link to="/artistes/nouveau" class="btn btn-outline-light">
        <FontAwesome icon="plus" class="me-1" />
        Nouvel Artiste
      </router-link>
    </div>

    <!-- Filtres -->
    <div class="row mb-4">
      <div class="col-md-4">
        <label for="genreFilter" class="form-label text-white">Filtrer par genre musical :</label>
        <select 
          id="genreFilter" 
          v-model="genreFilter" 
          @change="filtrerArtistes"
          class="form-select"
        >
          <option value="">Tous les genres</option>
          <option v-for="genre in genresDisponibles" :key="genre" :value="genre">
            {{ genre }}
          </option>
        </select>
      </div>
    </div>

    <!-- Message d'erreur -->
    <div v-if="artistesStore.error" class="alert alert-danger" role="alert">
      <FontAwesome icon="exclamation-triangle" class="me-2" />
      {{ artistesStore.error }}
    </div>

    <!-- Indicateur de chargement -->
    <div v-if="artistesStore.loading" class="text-center">
      <div class="spinner-border text-primary" role="status">
        <span class="visually-hidden">Chargement...</span>
      </div>
    </div>

    <!-- Liste des artistes -->
    <div v-else-if="artistesStore.artistes.length > 0" class="row">
      <div 
        v-for="artiste in artistesStore.artistes" 
        :key="artiste.id" 
        class="col-md-6 col-lg-4 mb-4"
      >
        <div class="card h-100">
          <div class="card-body">
            <h5 class="card-title">
              <FontAwesome icon="user" class="me-2" />
              {{ artiste.nom }}
            </h5>
            
            <p class="card-text">
              <FontAwesome icon="globe" class="me-1" />
              {{ artiste.origine || 'Origine non renseignée' }}
              <br>
              <FontAwesome icon="users" class="me-1" />
              {{ artiste.membres || 'N/A' }} membre(s)
              <br>
              <FontAwesome icon="music" class="me-1" />
              {{ artiste.albumsCount || 0 }} album(s)
            </p>
            
            <div class="mb-2">
              <span :class="['badge', getGenreClass(artiste.genre)]">
                {{ artiste.genre }}
              </span>
            </div>

            <!-- Biographie courte -->
            <div class="mb-2">
              <small class="text-muted">
                {{ artiste.biographie ? artiste.biographie.substring(0, 100) + '...' : 'Pas de biographie' }}
              </small>
            </div>

            <!-- Site web -->
            <div v-if="artiste.siteWeb" class="mb-2">
              <small class="text-muted">
                <FontAwesome icon="globe" class="me-1" />
                <a :href="artiste.siteWeb" target="_blank" class="text-decoration-none text-muted">
                  {{ artiste.siteWeb.replace('https://', '').replace('http://', '') }}
                </a>
              </small>
            </div>


            <!-- Bouton voir détails -->
            <div class="mb-2" @click.stop>
              <router-link 
                :to="`/artistes/${artiste.id}/detail`" 
                class="btn btn-outline-secondary btn-sm w-100"
              >
                <FontAwesome icon="eye" class="me-1" />
                Voir les détails
              </router-link>
            </div>

            <!-- Boutons d'action -->
            <div class="d-flex gap-2" @click.stop>
              <router-link 
                :to="`/artistes/${artiste.id}/modifier`" 
                class="btn btn-outline-primary btn-sm flex-fill"
                title="Modifier l'artiste"
              >
                <FontAwesome icon="pen" class="me-1" />
                Modifier
              </router-link>
              <button 
                @click="supprimerArtiste(artiste.id)"
                class="btn btn-outline-danger btn-sm flex-fill"
                title="Supprimer l'artiste"
              >
                <FontAwesome icon="trash" class="me-1" />
                Supprimer
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Message si aucun artiste -->
    <div v-else class="text-center">
      <div class="card">
        <div class="card-body">
          <h5 class="card-title">
            <FontAwesome icon="microphone" class="me-2" />
            Aucun artiste trouvé
          </h5>
          <p class="card-text">
            Il n'y a actuellement aucun artiste enregistré.
          </p>
          <router-link to="/artistes/nouveau" class="btn btn-primary">
            <FontAwesome icon="plus" class="me-1" />
            Créer le premier artiste
          </router-link>
        </div>
      </div>
    </div>

    <!-- Statistiques -->
    <div v-if="artistesStore.artistes.length > 0" class="mt-4">
      <div class="card bg-light">
        <div class="card-body text-center">
          <h6 class="card-title">
            <FontAwesome icon="chart-bar" class="me-2" />
            Statistiques
          </h6>
          <p class="card-text">
            <strong>{{ artistesStore.artisteCount }}</strong> artiste(s) au total
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Cartes modernes */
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

/* Boutons */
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

.btn-info {
  background-color: #0dcaf0;
  border-color: #0dcaf0;
}

.btn-info:hover {
  background-color: #31d2f2;
  border-color: #25cff2;
  transform: translateY(-1px);
}

.flex-fill {
  flex: 1;
}

.d-flex.gap-2 {
  gap: 0.5rem !important;
}

/* Badges */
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
}

/* Filtres */
.form-label {
  font-weight: 600;
  margin-bottom: 0.5rem;
}

.form-select {
  border-radius: 12px;
}
</style>
