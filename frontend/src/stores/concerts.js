// Store Pinia pour la gestion des concerts
// Utilise l'API REST backend pour les opérations CRUD
// Gère l'état local des concerts avec réactivité Vue.js

import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import axios from 'axios'
import { API_CONFIG, buildApiUrl } from '@/config/api'

export const useConcertsStore = defineStore('concerts', () => {
  // État réactif
  const concerts = ref([])
  const loading = ref(false)
  const error = ref(null)

  // Getters (computed)
  const concertCount = computed(() => concerts.value.length)
  
  // Filtrer les concerts par style musical
  const getConcertsByStyle = computed(() => {
    return (style) => {
      if (!style) return concerts.value
      return concerts.value.filter(concert => 
        concert.style.toLowerCase() === style.toLowerCase()
      )
    }
  })

  // Obtenir un concert par son ID
  const getConcertById = computed(() => {
    return (id) => concerts.value.find(concert => concert.id === parseInt(id))
  })

  // Calculer les jours restants avant un concert (bonus)
  const getJoursRestants = computed(() => {
    return (dateConcert) => {
      const aujourdhui = new Date()
      const dateEvent = new Date(dateConcert)
      const diffTime = dateEvent - aujourdhui
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
      return diffDays
    }
  })

  // Actions

  // Récupérer tous les concerts depuis l'API
  async function fetchConcerts(filters = {}) {
    loading.value = true
    error.value = null
    
    try {
      let url = buildApiUrl('/concerts')
      const params = new URLSearchParams()
      
      // Ajouter les filtres à la requête
      if (filters.style) params.append('style', filters.style)
      
      if (params.toString()) {
        url += `?${params.toString()}`
      }

      const response = await axios.get(url)
      concerts.value = response.data
    } catch (err) {
      error.value = `Erreur lors du chargement des concerts: ${err.message}`
      console.error('Erreur fetchConcerts:', err)
    } finally {
      loading.value = false
    }
  }

  // Créer un nouveau concert
  async function createConcert(concertData) {
    loading.value = true
    error.value = null
    
    try {
      const response = await axios.post(buildApiUrl('/concerts'), concertData)
      const nouveauConcert = response.data
      
      // Ajouter le nouveau concert à la liste locale
      concerts.value.push(nouveauConcert)

      return nouveauConcert
    } catch (err) {
      error.value = `Erreur lors de la création du concert: ${err.message}`
      console.error('Erreur createConcert:', err)
      throw err
    } finally {
      loading.value = false
    }
  }

  // Modifier un concert existant
  async function updateConcert(id, concertData) {
    loading.value = true
    error.value = null
    
    try {
      const response = await axios.put(buildApiUrl(`/concerts/${id}`), concertData)
      const concertModifie = response.data
      
      // Mettre à jour le concert dans la liste locale
      const index = concerts.value.findIndex(c => c.id === parseInt(id))
      if (index !== -1) {
        concerts.value[index] = concertModifie
      }

      return concertModifie
    } catch (err) {
      error.value = `Erreur lors de la modification du concert: ${err.message}`
      console.error('Erreur updateConcert:', err)
      throw err
    } finally {
      loading.value = false
    }
  }

  // Supprimer un concert
  async function deleteConcert(id) {
    loading.value = true
    error.value = null
    
    try {
      await axios.delete(buildApiUrl(`/concerts/${id}`))
      
      // Retirer le concert de la liste locale
      const index = concerts.value.findIndex(c => c.id === parseInt(id))
      if (index !== -1) {
        concerts.value.splice(index, 1)
      }
    } catch (err) {
      error.value = `Erreur lors de la suppression du concert: ${err.message}`
      console.error('Erreur deleteConcert:', err)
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
    concerts,
    loading,
    error,
    
    // Getters
    concertCount,
    getConcertsByStyle,
    getConcertById,
    getJoursRestants,
    
    // Actions
    fetchConcerts,
    createConcert,
    updateConcert,
    deleteConcert,
    clearError
  }
})