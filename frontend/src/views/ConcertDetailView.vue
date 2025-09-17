<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useConcertsStore } from '@/stores/concerts'
import { useArtistesStore } from '@/stores/artistes'

// Router et route
const route = useRoute()
const router = useRouter()

// Stores
const concertsStore = useConcertsStore()
const artistesStore = useArtistesStore()

// État
const concert = ref(null)
const loading = ref(true)

// ID du concert depuis l'URL
const concertId = computed(() => parseInt(route.params.id))

// Artistes de ce concert
const artistesConcert = computed(() => {
  if (!concert.value || !concert.value.artistesIds) return []
  return concert.value.artistesIds.map(id => 
    artistesStore.getArtisteById(id)
  ).filter(Boolean)
})

// Charger les données
onMounted(async () => {
  try {
    // Charger les concerts et artistes
    await Promise.all([
      concertsStore.fetchConcerts(),
      artistesStore.fetchArtistes()
    ])
    
    // Trouver le concert
    concert.value = concertsStore.getConcertById(concertId.value)
    
    if (!concert.value) {
      alert('Concert non trouvé')
      router.push('/')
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
    weekday: 'long',
    day: '2-digit',
    month: 'long', 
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

function getJoursRestants(dateConcert) {
  const aujourdhui = new Date()
  const dateEvent = new Date(dateConcert)
  const diffTime = dateEvent - aujourdhui
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
  return diffDays
}

function getStatutClass(statut) {
  const statutClasses = {
    'planifie': 'bg-primary',
    'annule': 'bg-danger',
    'reporte': 'bg-warning',
    'termine': 'bg-secondary'
  }
  return statutClasses[statut] || 'bg-primary'
}

function getStatutLabel(statut) {
  const statutLabels = {
    'planifie': 'Planifié',
    'annule': 'Annulé',
    'reporte': 'Reporté',
    'termine': 'Terminé'
  }
  return statutLabels[statut] || statut
}
</script>

<template>
  <div class="concert-detail-view">
    <!-- Indicateur de chargement -->
    <div v-if="loading" class="text-center">
      <div class="spinner-border text-primary" role="status">
        <span class="visually-hidden">Chargement...</span>
      </div>
    </div>

    <!-- Contenu principal -->
    <div v-else-if="concert">
      <!-- En-tête -->
      <div class="d-flex justify-content-between align-items-center mb-4">
        <nav aria-label="breadcrumb">
          <ol class="breadcrumb">
            <li class="breadcrumb-item">
              <router-link to="/">Concerts</router-link>
            </li>
            <li class="breadcrumb-item active">{{ concert.nom }}</li>
          </ol>
        </nav>
        <div>
          <router-link :to="`/concerts/${concert.id}/modifier`" class="btn btn-outline-primary me-2">
            <FontAwesome icon="pen" class="me-1" />
            Modifier
          </router-link>
          <router-link to="/" class="btn btn-outline-secondary">
            <FontAwesome icon="arrow-left" class="me-1" />
            Retour
          </router-link>
        </div>
      </div>

      <!-- Informations principales -->
      <div class="row">
        <div class="col-lg-8">
          <!-- Carte principale du concert -->
          <div class="card mb-4">
            <div class="card-body">
              <h1 class="card-title">
                <FontAwesome icon="music" class="me-2" />
                {{ concert.nom }}
              </h1>
              
              <div class="mb-3">
                <span :class="['badge', 'fs-6', 'me-2', getStyleClass(concert.style)]">
                  {{ concert.style }}
                </span>
                <span :class="['badge', 'fs-6', getStatutClass(concert.statut)]">
                  {{ getStatutLabel(concert.statut) }}
                </span>
              </div>

              <div class="row mb-3">
                <div class="col-md-6">
                  <h5><FontAwesome icon="calendar-alt" class="me-2" />Date et heure</h5>
                  <p class="mb-1">{{ formaterDate(concert.date) }}</p>
                  <small class="text-muted">
                    <FontAwesome icon="clock" class="me-1" />
                    <span v-if="getJoursRestants(concert.date) > 0">
                      Dans {{ getJoursRestants(concert.date) }} jour(s)
                    </span>
                    <span v-else-if="getJoursRestants(concert.date) === 0">
                      Aujourd'hui !
                    </span>
                    <span v-else class="text-danger">
                      Terminé
                    </span>
                  </small>
                </div>
                
                <div class="col-md-6">
                  <h5><FontAwesome icon="map-marker" class="me-2" />Lieu</h5>
                  <p>{{ concert.lieu }}</p>
                </div>
              </div>

              <div class="row mb-3">
                <div class="col-md-4">
                  <h6><FontAwesome icon="euro" class="me-1" />Prix d'entrée</h6>
                  <p class="h4 text-primary">{{ concert.prix }}€</p>
                </div>
                <div class="col-md-4" v-if="concert.capacite">
                  <h6><FontAwesome icon="users" class="me-1" />Capacité</h6>
                  <p>{{ concert.capacite.toLocaleString() }} places</p>
                </div>
              </div>
            </div>
          </div>

          <!-- Description -->
          <div v-if="concert.description" class="card mb-4">
            <div class="card-header">
              <h5 class="mb-0">
                <FontAwesome icon="align-left" class="me-2" />
                Description
              </h5>
            </div>
            <div class="card-body">
              <p class="card-text">{{ concert.description }}</p>
            </div>
          </div>
        </div>

        <!-- Sidebar avec informations complémentaires -->
        <div class="col-lg-4">
          <div class="card">
            <div class="card-header">
              <h5 class="mb-0">
                <FontAwesome icon="info-circle" class="me-2" />
                Informations
              </h5>
            </div>
            <div class="card-body">
              <div class="row text-center mb-3">
                <div class="col-6">
                  <h4 class="text-primary">{{ artistesConcert.length }}</h4>
                  <small class="text-muted">Artiste(s)</small>
                </div>
                <div class="col-6">
                  <h4 class="text-success">{{ concert.prix }}€</h4>
                  <small class="text-muted">Prix</small>
                </div>
              </div>
              
              <div v-if="concert.capacite" class="text-center">
                <h5 class="text-info">{{ concert.capacite.toLocaleString() }}</h5>
                <small class="text-muted">Places disponibles</small>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Line-up des artistes -->
      <div class="mt-4">
        <h3>
          <FontAwesome icon="microphone" class="me-2" />
          Line-up ({{ artistesConcert.length }} artiste{{ artistesConcert.length > 1 ? 's' : '' }})
        </h3>
        
        <div v-if="artistesConcert.length === 0" class="alert alert-info">
          <FontAwesome icon="info-circle" class="me-2" />
          Aucun artiste programmé pour ce concert.
        </div>

        <div v-else class="row">
          <div 
            v-for="artiste in artistesConcert" 
            :key="artiste.id" 
            class="col-md-6 col-lg-4 mb-3"
          >
            <div class="card h-100">
              <div class="card-body">
                <h6 class="card-title">
                  <router-link :to="`/artistes/${artiste.id}/detail`" class="text-decoration-none">
                    <FontAwesome icon="user" class="me-1" />
                    {{ artiste.nom }}
                  </router-link>
                </h6>
                
                <p class="card-text small">
                  <FontAwesome icon="globe" class="me-1" />
                  {{ artiste.origine || 'Origine inconnue' }}
                  <br>
                  <FontAwesome icon="users" class="me-1" />
                  {{ artiste.membres || 'N/A' }} membre(s)
                </p>
                
                <div class="mb-2">
                  <span :class="['badge', 'badge-sm', getGenreClass(artiste.genre)]">
                    {{ artiste.genre }}
                  </span>
                </div>

                <div class="mb-2">
                  <small class="text-muted">
                    {{ artiste.biographie ? artiste.biographie.substring(0, 80) + '...' : 'Pas de biographie' }}
                  </small>
                </div>

                <router-link :to="`/artistes/${artiste.id}/detail`" class="btn btn-outline-primary btn-sm">
                  <FontAwesome icon="eye" class="me-1" />
                  Voir l'artiste
                </router-link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Erreur si concert non trouvé -->
    <div v-else class="text-center">
      <div class="alert alert-danger">
        <h4><FontAwesome icon="exclamation-triangle" class="me-2" />Concert non trouvé</h4>
        <p>Le concert demandé n'existe pas ou a été supprimé.</p>
        <router-link to="/" class="btn btn-primary">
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
</style>
