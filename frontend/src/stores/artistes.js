// Store Pinia pour la gestion des artistes
// Utilise l'API REST backend pour les opérations CRUD
// Gère l'état local des artistes avec réactivité Vue.js

import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import axios from 'axios'
import { API_CONFIG, buildApiUrl } from '@/config/api'

export const useArtistesStore = defineStore('artistes', () => {
  // État réactif
  const artistes = ref([])
  const loading = ref(false)
  const error = ref(null)

  // Getters (computed)
  const artisteCount = computed(() => artistes.value.length)

  // Filtrer les artistes par genre musical
  const getArtistesByGenre = computed(() => {
    return (genre) => {
      if (!genre) return artistes.value
      return artistes.value.filter(artiste =>
        artiste.genre.toLowerCase() === genre.toLowerCase()
      )
    }
  })

  // Obtenir un artiste par son ID
  const getArtisteById = computed(() => {
    return (id) => artistes.value.find(artiste => artiste.id === parseInt(id))
  })

  // Obtenir les genres uniques
  const genresUniques = computed(() => {
    const genres = artistes.value.map(artiste => artiste.genre)
    return [...new Set(genres)].sort()
  })

  // Actions

  // Récupérer tous les artistes depuis l'API
  async function fetchArtistes(filters = {}) {
    loading.value = true
    error.value = null

    try {
      let url = buildApiUrl('/artistes')
      const params = new URLSearchParams()

      // Ajouter les filtres à la requête
      if (filters.genre) params.append('genre', filters.genre)

      if (params.toString()) {
        url += `?${params.toString()}`
      }

      const response = await axios.get(url)
      artistes.value = response.data
    } catch (err) {
      error.value = `Erreur lors du chargement des artistes: ${err.message}`
      console.error('Erreur fetchArtistes:', err)
    } finally {
      loading.value = false
    }
  }

  // Créer un nouvel artiste
  async function createArtiste(artisteData) {
    loading.value = true
    error.value = null

    try {
      const response = await axios.post(buildApiUrl('/artistes'), artisteData)
      const nouvelArtiste = response.data

      // Ajouter le nouvel artiste à la liste locale
      artistes.value.push(nouvelArtiste)

      return nouvelArtiste
    } catch (err) {
      error.value = `Erreur lors de la création de l'artiste: ${err.message}`
      console.error('Erreur createArtiste:', err)
      throw err
    } finally {
      loading.value = false
    }
  }

  // Modifier un artiste existant
  async function updateArtiste(id, artisteData) {
    loading.value = true
    error.value = null

    try {
      const response = await axios.put(buildApiUrl(`/artistes/${id}`), artisteData)
      const artisteModifie = response.data

      // Mettre à jour l'artiste dans la liste locale
      const index = artistes.value.findIndex(a => a.id === parseInt(id))
      if (index !== -1) {
        artistes.value[index] = artisteModifie
      }

      return artisteModifie
    } catch (err) {
      error.value = `Erreur lors de la modification de l'artiste: ${err.message}`
      console.error('Erreur updateArtiste:', err)
      throw err
    } finally {
      loading.value = false
    }
  }

  // Supprimer un artiste
  async function deleteArtiste(id) {
    loading.value = true
    error.value = null

    try {
      await axios.delete(buildApiUrl(`/artistes/${id}`))

      // Retirer l'artiste de la liste locale
      const index = artistes.value.findIndex(a => a.id === parseInt(id))
      if (index !== -1) {
        artistes.value.splice(index, 1)
      }
    } catch (err) {
      error.value = `Erreur lors de la suppression de l'artiste: ${err.message}`
      console.error('Erreur deleteArtiste:', err)
      throw err
    } finally {
      loading.value = false
    }
  }

  // Réinitialiser les erreurs
  function clearError() {
    error.value = null
  }

  // Retourner l'état et les actions pour utilisation dans les composants
  return {
    // État
    artistes,
    loading,
    error,

    // Getters
    artisteCount,
    getArtistesByGenre,
    getArtisteById,
    genresUniques,

    // Actions
    fetchArtistes,
    createArtiste,
    updateArtiste,
    deleteArtiste,
    clearError
  }
})
