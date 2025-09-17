<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useConcertsStore } from '@/stores/concerts'
import { useArtistesStore } from '@/stores/artistes'

// Router et route
const route = useRoute()
const router = useRouter()

// Stores Pinia
const concertsStore = useConcertsStore()
const artistesStore = useArtistesStore()

// Déterminer si c'est une modification ou une création
const isEditing = ref(!!route.params.id)
const concertId = ref(route.params.id)

// Formulaire réactif
const form = ref({
  nom: '',
  date: '',
  lieu: '',
  style: '',
  prix: '',
  description: '',
  capacite: '',
  statut: 'planifie',
  artistesIds: [] // IDs des artistes sélectionnés
})

// Options pour les champs select
const stylesDisponibles = ['Rock', 'Jazz', 'Electro', 'Pop', 'Classique', 'Rap', 'Reggae', 'Country']
const statutsDisponibles = [
  { value: 'planifie', label: 'Planifié' },
  { value: 'annule', label: 'Annulé' },
  { value: 'reporte', label: 'Reporté' },
  { value: 'termine', label: 'Terminé' }
]

// État du formulaire
const loading = ref(false)
const errors = ref({})

// Charger les données du concert si en mode modification
onMounted(async () => {
  // Charger les artistes disponibles
  await artistesStore.fetchArtistes()
  
  if (isEditing.value) {
    try {
      loading.value = true
      
      // Chercher d'abord dans le store local
      let concert = concertsStore.getConcertById(parseInt(concertId.value))
      
      // Si pas trouvé localement, charger depuis l'API
      if (!concert) {
        await concertsStore.fetchConcerts()
        concert = concertsStore.getConcertById(parseInt(concertId.value))
      }
      
      if (concert) {
        // Remplir le formulaire avec les données du concert
        form.value = {
          nom: concert.nom || '',
          date: formatDateForInput(concert.date) || '',
          lieu: concert.lieu || '',
          style: concert.style || '',
          prix: concert.prix || '',
          description: concert.description || '',
          capacite: concert.capacite || '',
          statut: concert.statut || 'planifie',
          artistesIds: concert.artistesIds || []
        }
      } else {
        alert('Concert non trouvé')
        router.push('/')
      }
    } catch (error) {
      console.error('Erreur lors du chargement du concert:', error)
      alert('Erreur lors du chargement du concert')
      router.push('/')
    } finally {
      loading.value = false
    }
  }
})

// Fonction pour formater la date pour l'input datetime-local
function formatDateForInput(dateString) {
  if (!dateString) return ''
  const date = new Date(dateString)
  return date.toISOString().slice(0, 16) // Format YYYY-MM-DDTHH:MM
}

// Validation du formulaire
function validateForm() {
  errors.value = {}
  
  if (!form.value.nom.trim()) {
    errors.value.nom = 'Le nom du concert est requis'
  }
  
  if (!form.value.date) {
    errors.value.date = 'La date du concert est requise'
  }
  
  if (!form.value.lieu.trim()) {
    errors.value.lieu = 'Le lieu du concert est requis'
  }
  
  if (!form.value.style) {
    errors.value.style = 'Le style musical est requis'
  }
  
  if (!form.value.prix || form.value.prix <= 0) {
    errors.value.prix = 'Le prix doit être supérieur à 0'
  }
  
  return Object.keys(errors.value).length === 0
}

// Soumettre le formulaire
async function submitForm() {
  if (!validateForm()) {
    return
  }
  
  loading.value = true
  
  try {
    // Préparer les données à envoyer
    const concertData = {
      nom: form.value.nom.trim(),
      date: new Date(form.value.date).toISOString(),
      lieu: form.value.lieu.trim(),
      style: form.value.style,
      prix: parseFloat(form.value.prix),
      description: form.value.description.trim(),
      capacite: form.value.capacite ? parseInt(form.value.capacite) : null,
      statut: form.value.statut,
      artistesIds: form.value.artistesIds || []
    }
    
    if (isEditing.value) {
      // Modifier le concert existant
      await concertsStore.updateConcert(concertId.value, concertData)
      alert('Concert modifié avec succès !')
    } else {
      // Créer un nouveau concert
      await concertsStore.createConcert(concertData)
      alert('Concert créé avec succès !')
    }
    
    // Rediriger vers la liste des concerts
    router.push('/')
    
  } catch (error) {
    console.error('Erreur lors de la sauvegarde:', error)
    alert('Erreur lors de la sauvegarde du concert')
  } finally {
    loading.value = false
  }
}

// Annuler et retourner à la liste
function cancelForm() {
  router.push('/')
}
</script>

<template>
  <div class="concert-form-view">
    <!-- En-tête -->
    <div class="d-flex justify-content-between align-items-center mb-4">
      <h1>
        <FontAwesome icon="music" class="me-2" />
        {{ isEditing ? 'Modifier le Concert' : 'Nouveau Concert' }}
      </h1>
      <button @click="cancelForm" class="btn btn-outline-secondary">
        <FontAwesome icon="arrow-left" class="me-1" />
        Retour à la liste
      </button>
    </div>

    <!-- Indicateur de chargement -->
    <div v-if="loading" class="text-center">
      <div class="spinner-border text-primary" role="status">
        <span class="visually-hidden">Chargement...</span>
      </div>
    </div>

    <!-- Formulaire -->
    <div v-else class="row justify-content-center">
      <div class="col-lg-8">
        <div class="card">
          <div class="card-body">
            <form @submit.prevent="submitForm">
              <!-- Nom du concert -->
              <div class="mb-3">
                <label for="nom" class="form-label">
                  <FontAwesome icon="music" class="me-1" />
                  Nom du concert *
                </label>
                <input 
                  type="text" 
                  id="nom"
                  v-model="form.nom"
                  class="form-control"
                  :class="{ 'is-invalid': errors.nom }"
                  placeholder="Ex: Festival Rock Summer"
                  required
                >
                <div v-if="errors.nom" class="invalid-feedback">
                  {{ errors.nom }}
                </div>
              </div>

              <!-- Date et heure -->
              <div class="mb-3">
                <label for="date" class="form-label">
                  <FontAwesome icon="calendar" class="me-1" />
                  Date et heure *
                </label>
                <input 
                  type="datetime-local" 
                  id="date"
                  v-model="form.date"
                  class="form-control"
                  :class="{ 'is-invalid': errors.date }"
                  required
                >
                <div v-if="errors.date" class="invalid-feedback">
                  {{ errors.date }}
                </div>
              </div>

              <!-- Lieu -->
              <div class="mb-3">
                <label for="lieu" class="form-label">
                  <FontAwesome icon="map-marker" class="me-1" />
                  Lieu *
                </label>
                <input 
                  type="text" 
                  id="lieu"
                  v-model="form.lieu"
                  class="form-control"
                  :class="{ 'is-invalid': errors.lieu }"
                  placeholder="Ex: Stade Olympique"
                  required
                >
                <div v-if="errors.lieu" class="invalid-feedback">
                  {{ errors.lieu }}
                </div>
              </div>

              <!-- Style musical -->
              <div class="mb-3">
                <label for="style" class="form-label">
                  <FontAwesome icon="music" class="me-1" />
                  Style musical *
                </label>
                <select 
                  id="style"
                  v-model="form.style"
                  class="form-select"
                  :class="{ 'is-invalid': errors.style }"
                  required
                >
                  <option value="">Choisir un style</option>
                  <option v-for="style in stylesDisponibles" :key="style" :value="style">
                    {{ style }}
                  </option>
                </select>
                <div v-if="errors.style" class="invalid-feedback">
                  {{ errors.style }}
                </div>
              </div>

              <!-- Sélection des artistes -->
              <div class="mb-3">
                <label for="artistes" class="form-label">
                  <FontAwesome icon="microphone" class="me-1" />
                  Artistes programmés
                </label>
                <div class="card">
                  <div class="card-body">
                    <div v-if="artistesStore.artistes.length === 0" class="text-muted">
                      <FontAwesome icon="info-circle" class="me-1" />
                      Aucun artiste disponible. <router-link to="/artistes/nouveau">Créer un artiste</router-link>
                    </div>
                    <div v-else class="row">
                      <div v-for="artiste in artistesStore.artistes" :key="artiste.id" class="col-md-6 mb-2">
                        <div class="form-check">
                          <input 
                            type="checkbox" 
                            :id="`artiste-${artiste.id}`"
                            :value="artiste.id"
                            v-model="form.artistesIds"
                            class="form-check-input"
                          >
                          <label :for="`artiste-${artiste.id}`" class="form-check-label">
                            <strong>{{ artiste.nom }}</strong>
                            <br>
                            <small class="text-muted">{{ artiste.genre }}</small>
                          </label>
                        </div>
                      </div>
                    </div>
                    <div v-if="form.artistesIds.length > 0" class="mt-2">
                      <small class="text-success">
                        <FontAwesome icon="check" class="me-1" />
                        {{ form.artistesIds.length }} artiste(s) sélectionné(s)
                      </small>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Prix -->
              <div class="mb-3">
                <label for="prix" class="form-label">
                  <FontAwesome icon="euro" class="me-1" />
                  Prix d'entrée (€) *
                </label>
                <input 
                  type="number" 
                  id="prix"
                  v-model="form.prix"
                  class="form-control"
                  :class="{ 'is-invalid': errors.prix }"
                  placeholder="25.50"
                  min="0"
                  step="0.01"
                  required
                >
                <div v-if="errors.prix" class="invalid-feedback">
                  {{ errors.prix }}
                </div>
              </div>

              <!-- Capacité (optionnel) -->
              <div class="mb-3">
                <label for="capacite" class="form-label">
                  <FontAwesome icon="users" class="me-1" />
                  Capacité (optionnel)
                </label>
                <input 
                  type="number" 
                  id="capacite"
                  v-model="form.capacite"
                  class="form-control"
                  placeholder="50000"
                  min="1"
                >
              </div>

              <!-- Statut -->
              <div class="mb-3">
                <label for="statut" class="form-label">
                  <FontAwesome icon="info-circle" class="me-1" />
                  Statut
                </label>
                <select 
                  id="statut"
                  v-model="form.statut"
                  class="form-select"
                >
                  <option v-for="statut in statutsDisponibles" :key="statut.value" :value="statut.value">
                    {{ statut.label }}
                  </option>
                </select>
              </div>

              <!-- Description (optionnel) -->
              <div class="mb-3">
                <label for="description" class="form-label">
                  <FontAwesome icon="align-left" class="me-1" />
                  Description (optionnel)
                </label>
                <textarea 
                  id="description"
                  v-model="form.description"
                  class="form-control"
                  rows="3"
                  placeholder="Description de l'événement..."
                ></textarea>
              </div>

              <!-- Boutons -->
              <div class="d-flex justify-content-end gap-2">
                <button type="button" @click="cancelForm" class="btn btn-outline-secondary">
                  <FontAwesome icon="times" class="me-1" />
                  Annuler
                </button>
                <button type="submit" class="btn btn-primary" :disabled="loading">
                  <FontAwesome icon="check" class="me-1" />
                  {{ isEditing ? 'Modifier' : 'Créer' }}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
