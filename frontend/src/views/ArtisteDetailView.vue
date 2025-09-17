<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useArtistesStore } from '@/stores/artistes'
import { useConcertsStore } from '@/stores/concerts'

// Router et route
const route = useRoute()
const router = useRouter()

// Stores
const artistesStore = useArtistesStore()
const concertsStore = useConcertsStore()

// État
const artiste = ref(null)
const loading = ref(true)

// ID de l'artiste depuis l'URL
const artisteId = computed(() => parseInt(route.params.id))

// Concerts où cet artiste participe
const concertsArtiste = computed(() => {
  if (!artiste.value) return []
  return concertsStore.concerts.filter(concert => 
    concert.artistesIds && concert.artistesIds.includes(artiste.value.id)
  )
})

// Charger les données
onMounted(async () => {
  try {
    // Charger les artistes et concerts
    await Promise.all([
      artistesStore.fetchArtistes(),
      concertsStore.fetchConcerts()
    ])
    
    // Trouver l'artiste
    artiste.value = artistesStore.getArtisteById(artisteId.value)
    
    if (!artiste.value) {
      alert('Artiste non trouvé')
      router.push('/artistes')
    }
  } catch (error) {
    console.error('Erreur lors du chargement:', error)
    alert('Erreur lors du chargement des données')
  } finally {
    loading.value = false
  }
})

// Fonctions utilitaires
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

function getGenreClass(genre) {
  return getStyleClass(genre)
}
</script>

<template>
  <div class="artiste-detail-view">
    <!-- Indicateur de chargement -->
    <div v-if="loading" class="text-center">
      <div class="spinner-border text-primary" role="status">
        <span class="visually-hidden">Chargement...</span>
      </div>
    </div>

    <!-- Contenu principal -->
    <div v-else-if="artiste">
      <!-- En-tête -->
      <div class="d-flex justify-content-between align-items-center mb-4">
        <nav aria-label="breadcrumb">
          <ol class="breadcrumb">
            <li class="breadcrumb-item">
              <router-link to="/artistes">Artistes</router-link>
            </li>
            <li class="breadcrumb-item active">{{ artiste.nom }}</li>
          </ol>
        </nav>
        <div>
          <router-link :to="`/artistes/${artiste.id}/modifier`" class="btn btn-outline-primary me-2">
            <FontAwesome icon="pen" class="me-1" />
            Modifier
          </router-link>
          <router-link to="/artistes" class="btn btn-outline-secondary">
            <FontAwesome icon="arrow-left" class="me-1" />
            Retour
          </router-link>
        </div>
      </div>

      <!-- Informations principales -->
      <div class="row">
        <div class="col-lg-8">
          <!-- Carte principale de l'artiste -->
          <div class="card mb-4">
            <div class="card-body">
              <div class="row">
                <div class="col-md-8">
                  <h1 class="card-title">
                    <FontAwesome icon="microphone" class="me-2" />
                    {{ artiste.nom }}
                  </h1>
                  
                  <div class="mb-3">
                    <span :class="['badge', 'fs-6', getGenreClass(artiste.genre)]">
                      {{ artiste.genre }}
                    </span>
                  </div>

                  <div class="row mb-3">
                    <div class="col-sm-6" v-if="artiste.origine">
                      <strong><FontAwesome icon="globe" class="me-1" /> Origine :</strong><br>
                      {{ artiste.origine }}
                    </div>
                    <div class="col-sm-3" v-if="artiste.membres">
                      <strong><FontAwesome icon="users" class="me-1" /> Membres :</strong><br>
                      {{ artiste.membres }}
                    </div>
                    <div class="col-sm-3" v-if="artiste.albumsCount">
                      <strong><FontAwesome icon="music" class="me-1" /> Albums :</strong><br>
                      {{ artiste.albumsCount }}
                    </div>
                  </div>

                  <div v-if="artiste.siteWeb" class="mb-3">
                    <a :href="artiste.siteWeb" target="_blank" class="btn btn-outline-info">
                      <FontAwesome icon="external-link" class="me-1" />
                      Site web officiel
                    </a>
                  </div>
                </div>
                
                <div class="col-md-4" v-if="artiste.image">
                  <div class="text-center">
                    <img :src="`/images/${artiste.image}`" :alt="artiste.nom" class="img-fluid rounded">
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Biographie -->
          <div class="card mb-4">
            <div class="card-header">
              <h5 class="mb-0">
                <FontAwesome icon="align-left" class="me-2" />
                Biographie
              </h5>
            </div>
            <div class="card-body">
              <p class="card-text">{{ artiste.biographie || 'Aucune biographie disponible.' }}</p>
            </div>
          </div>
        </div>

        <!-- Sidebar avec statistiques -->
        <div class="col-lg-4">
          <div class="card">
            <div class="card-header">
              <h5 class="mb-0">
                <FontAwesome icon="chart-bar" class="me-2" />
                Statistiques
              </h5>
            </div>
            <div class="card-body">
              <div class="row text-center">
                <div class="col-6">
                  <h3 class="text-primary">{{ concertsArtiste.length }}</h3>
                  <small class="text-muted">Concert(s)</small>
                </div>
                <div class="col-6" v-if="artiste.albumsCount">
                  <h3 class="text-success">{{ artiste.albumsCount }}</h3>
                  <small class="text-muted">Album(s)</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Concerts de cet artiste -->
      <div class="mt-4">
        <h3>
          <FontAwesome icon="calendar-alt" class="me-2" />
          Concerts programmés ({{ concertsArtiste.length }})
        </h3>
        
        <div v-if="concertsArtiste.length === 0" class="alert alert-info">
          <FontAwesome icon="info-circle" class="me-2" />
          Cet artiste n'est programmé dans aucun concert pour le moment.
        </div>

        <div v-else class="row">
          <div 
            v-for="concert in concertsArtiste" 
            :key="concert.id" 
            class="col-md-6 col-lg-4 mb-3"
          >
            <div class="card h-100">
              <div class="card-body">
                <h6 class="card-title">
                  <router-link :to="`/concerts/${concert.id}/detail`" class="text-decoration-none">
                    <FontAwesome icon="music" class="me-1" />
                    {{ concert.nom }}
                  </router-link>
                </h6>
                
                <p class="card-text small">
                  <FontAwesome icon="map-marker" class="me-1" />
                  {{ concert.lieu }}
                  <br>
                  <FontAwesome icon="calendar" class="me-1" />
                  {{ formaterDate(concert.date) }}
                  <br>
                  <FontAwesome icon="euro" class="me-1" />
                  {{ concert.prix }}€
                </p>
                
                <div class="mb-2">
                  <span :class="['badge', 'badge-sm', getStyleClass(concert.style)]">
                    {{ concert.style }}
                  </span>
                </div>

                <router-link :to="`/concerts/${concert.id}/detail`" class="btn btn-outline-primary btn-sm">
                  <FontAwesome icon="eye" class="me-1" />
                  Voir le concert
                </router-link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Erreur si artiste non trouvé -->
    <div v-else class="text-center">
      <div class="alert alert-danger">
        <h4><FontAwesome icon="exclamation-triangle" class="me-2" />Artiste non trouvé</h4>
        <p>L'artiste demandé n'existe pas ou a été supprimé.</p>
        <router-link to="/artistes" class="btn btn-primary">
          <FontAwesome icon="arrow-left" class="me-1" />
          Retour à la liste
        </router-link>
      </div>
    </div>
  </div>
</template>

<style scoped>
.badge-sm {
  font-size: 0.75em;
}

/* Nom de l'artiste en blanc */
.card-title h1 {
  color: white !important;
}

/* Liens de navigation en blanc (breadcrumb seulement) */
.breadcrumb-item a {
  color: white !important;
}

/* Liens de navigation en blanc */
.breadcrumb-item.active {
  color: white !important;
}

/* Liens vers les concerts en blanc */
.text-decoration-none {
  color: white !important;
}
</style>
