import './assets/main.css'

// Import Bootstrap CSS et JS pour le style et les composants interactifs
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'

// Import FontAwesome pour les icônes
import '@fortawesome/fontawesome-free/css/all.min.css'

// Import Vue FontAwesome
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { library } from '@fortawesome/fontawesome-svg-core'
import { 
  faMusic, faCalendarAlt, faClock, faPlus, faPen, faTrash, 
  faMapMarker, faEuro, faMicrophone, faUser, faGlobe, 
  faUsers, faChartBar, faEye, faArrowLeft, faCheck, 
  faTimes, faExternalLink, faFile, faExclamationTriangle,
  faInfoCircle, faAlignLeft, faSave, faLink
} from '@fortawesome/free-solid-svg-icons'

// Ajouter les icônes à la librairie
library.add(
  faMusic, faCalendarAlt, faClock, faPlus, faPen, faTrash, 
  faMapMarker, faEuro, faMicrophone, faUser, faGlobe, 
  faUsers, faChartBar, faEye, faArrowLeft, faCheck, 
  faTimes, faExternalLink, faFile, faExclamationTriangle,
  faInfoCircle, faAlignLeft, faSave, faLink
)

import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'

const app = createApp(App)

// Enregistrer le composant FontAwesome globalement
app.component('FontAwesome', FontAwesomeIcon)

app.use(createPinia())
app.use(router)

app.mount('#app')
