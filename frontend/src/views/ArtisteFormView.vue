<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useArtistesStore } from '@/stores/artistes'

// Router et route
const route = useRoute()
const router = useRouter()

// Store Pinia
const artistesStore = useArtistesStore()

// Déterminer si c'est une modification ou une création
const isEditing = ref(!!route.params.id)
const artisteId = ref(route.params.id)

// Formulaire réactif
const form = ref({
  nom: '',
  genre: '',
  biographie: '',
  origine: '',
  membres: '',
  albumsCount: '',
  siteWeb: '',
  image: ''
})

// Options pour les champs select
const genresDisponibles = ['Rock', 'Jazz', 'Electro', 'Pop', 'Classique', 'Rap', 'Reggae', 'Country']

// État du formulaire
const loading = ref(false)
const errors = ref({})

// Charger les données de l'artiste si en mode modification
onMounted(async () => {
  if (isEditing.value) {
    try {
      loading.value = true
      
      // Chercher d'abord dans le store local
      let artiste = artistesStore.getArtisteById(parseInt(artisteId.value))
      
      // Si pas trouvé localement, charger depuis l'API
      if (!artiste) {
        await artistesStore.fetchArtistes()
        artiste = artistesStore.getArtisteById(parseInt(artisteId.value))
      }
      
      if (artiste) {
        // Remplir le formulaire avec les données de l'artiste
        form.value = {
          nom: artiste.nom || '',
          genre: artiste.genre || '',
          biographie: artiste.biographie || '',
          origine: artiste.origine || '',
          membres: artiste.membres || '',
          albumsCount: artiste.albumsCount || '',
          siteWeb: artiste.siteWeb || '',
          image: artiste.image || ''
        }
      } else {
        alert('Artiste non trouvé')
        router.push('/artistes')
      }
    } catch (error) {
      console.error('Erreur lors du chargement de l\'artiste:', error)
      alert('Erreur lors du chargement de l\'artiste')
      router.push('/artistes')
    } finally {
      loading.value = false
    }
  }
})

// Validation du formulaire
function validateForm() {
  errors.value = {}
  
  if (!form.value.nom.trim()) {
    errors.value.nom = 'Le nom de l\'artiste est requis'
  }
  
  if (!form.value.genre) {
    errors.value.genre = 'Le genre musical est requis'
  }
  
  if (!form.value.biographie.trim()) {
    errors.value.biographie = 'La biographie est requise'
  }
  
  // Validation optionnelle pour l'URL du site web
  if (form.value.siteWeb && !isValidUrl(form.value.siteWeb)) {
    errors.value.siteWeb = 'L\'URL du site web n\'est pas valide'
  }
  
  return Object.keys(errors.value).length === 0
}

// Fonction pour valider une URL
function isValidUrl(string) {
  try {
    new URL(string)
    return true
  } catch (_) {
    return false
  }
}

// Soumettre le formulaire
async function submitForm() {
  if (!validateForm()) {
    return
  }
  
  loading.value = true
  
  try {
    // Préparer les données à envoyer
    const artisteData = {
      nom: form.value.nom.trim(),
      genre: form.value.genre,
      biographie: form.value.biographie.trim(),
      origine: form.value.origine.trim() || null,
      membres: form.value.membres ? parseInt(form.value.membres) : null,
      albumsCount: form.value.albumsCount ? parseInt(form.value.albumsCount) : null,
      siteWeb: form.value.siteWeb.trim() || null,
      image: form.value.image.trim() || null
    }
    
    if (isEditing.value) {
      // Modifier l'artiste existant
      await artistesStore.updateArtiste(artisteId.value, artisteData)
      alert('Artiste modifié avec succès !')
    } else {
      // Créer un nouvel artiste
      await artistesStore.createArtiste(artisteData)
      alert('Artiste créé avec succès !')
    }
    
    // Rediriger vers la liste des artistes
    router.push('/artistes')
    
  } catch (error) {
    console.error('Erreur lors de la sauvegarde:', error)
    alert('Erreur lors de la sauvegarde de l\'artiste')
  } finally {
    loading.value = false
  }
}

// Annuler et retourner à la liste
function cancelForm() {
  router.push('/artistes')
}
</script>

<template>
  <div class="artiste-form-view">
    <!-- En-tête -->
    <div class="d-flex justify-content-between align-items-center mb-4">
      <h1>
        <FontAwesome icon="microphone" class="me-2" />
        {{ isEditing ? 'Modifier l\'Artiste' : 'Nouvel Artiste' }}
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
              <!-- Nom de l'artiste -->
              <div class="mb-3">
                <label for="nom" class="form-label">
                  <FontAwesome icon="user" class="me-1" />
                  Nom de l'artiste *
                </label>
                <input 
                  type="text" 
                  id="nom"
                  v-model="form.nom"
                  class="form-control"
                  :class="{ 'is-invalid': errors.nom }"
                  placeholder="Ex: Les Rockers Fous"
                  required
                >
                <div v-if="errors.nom" class="invalid-feedback">
                  {{ errors.nom }}
                </div>
              </div>

              <!-- Genre musical -->
              <div class="mb-3">
                <label for="genre" class="form-label">
                  <FontAwesome icon="music" class="me-1" />
                  Genre musical *
                </label>
                <select 
                  id="genre"
                  v-model="form.genre"
                  class="form-select"
                  :class="{ 'is-invalid': errors.genre }"
                  required
                >
                  <option value="">Choisir un genre</option>
                  <option v-for="genre in genresDisponibles" :key="genre" :value="genre">
                    {{ genre }}
                  </option>
                </select>
                <div v-if="errors.genre" class="invalid-feedback">
                  {{ errors.genre }}
                </div>
              </div>

              <!-- Biographie -->
              <div class="mb-3">
                <label for="biographie" class="form-label">
                  <FontAwesome icon="align-left" class="me-1" />
                  Biographie *
                </label>
                <textarea 
                  id="biographie"
                  v-model="form.biographie"
                  class="form-control"
                  :class="{ 'is-invalid': errors.biographie }"
                  rows="4"
                  placeholder="Décrivez l'artiste, son histoire, son style..."
                  required
                ></textarea>
                <div v-if="errors.biographie" class="invalid-feedback">
                  {{ errors.biographie }}
                </div>
              </div>

              <!-- Origine -->
              <div class="mb-3">
                <label for="origine" class="form-label">
                  <FontAwesome icon="globe" class="me-1" />
                  Origine (optionnel)
                </label>
                <input 
                  type="text" 
                  id="origine"
                  v-model="form.origine"
                  class="form-control"
                  placeholder="Ex: Paris, France"
                >
              </div>

              <!-- Nombre de membres -->
              <div class="mb-3">
                <label for="membres" class="form-label">
                  <FontAwesome icon="users" class="me-1" />
                  Nombre de membres (optionnel)
                </label>
                <input 
                  type="number" 
                  id="membres"
                  v-model="form.membres"
                  class="form-control"
                  placeholder="4"
                  min="1"
                >
              </div>

              <!-- Nombre d'albums -->
              <div class="mb-3">
                <label for="albumsCount" class="form-label">
                  <FontAwesome icon="music" class="me-1" />
                  Nombre d'albums (optionnel)
                </label>
                <input 
                  type="number" 
                  id="albumsCount"
                  v-model="form.albumsCount"
                  class="form-control"
                  placeholder="3"
                  min="0"
                >
              </div>

              <!-- Site web -->
              <div class="mb-3">
                <label for="siteWeb" class="form-label">
                  <FontAwesome icon="link" class="me-1" />
                  Site web (optionnel)
                </label>
                <input 
                  type="url" 
                  id="siteWeb"
                  v-model="form.siteWeb"
                  class="form-control"
                  :class="{ 'is-invalid': errors.siteWeb }"
                  placeholder="https://www.example.com"
                >
                <div v-if="errors.siteWeb" class="invalid-feedback">
                  {{ errors.siteWeb }}
                </div>
              </div>

              <!-- Image -->
              <div class="mb-3">
                <label for="image" class="form-label">
                  <FontAwesome icon="file" class="me-1" />
                  Nom du fichier image (optionnel)
                </label>
                <input 
                  type="text" 
                  id="image"
                  v-model="form.image"
                  class="form-control"
                  placeholder="artiste.jpg"
                >
                <small class="form-text text-muted">
                  Nom du fichier image (ex: artiste.jpg)
                </small>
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
