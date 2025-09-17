import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'concerts',
      component: HomeView,
      meta: { title: 'Liste des Concerts' }
    },
    {
      path: '/concerts/nouveau',
      name: 'nouveau-concert',
      component: () => import('../views/ConcertFormView.vue'),
      meta: { title: 'Nouveau Concert' }
    },
    {
      path: '/concerts/:id/modifier',
      name: 'modifier-concert',
      component: () => import('../views/ConcertFormView.vue'),
      props: true,
      meta: { title: 'Modifier Concert' }
    },
    {
      path: '/concerts/:id/detail',
      name: 'detail-concert',
      component: () => import('../views/ConcertDetailView.vue'),
      props: true,
      meta: { title: 'Détail Concert' }
    },
    {
      path: '/artistes',
      name: 'artistes',
      component: () => import('../views/ArtistesView.vue'),
      meta: { title: 'Liste des Artistes' }
    },
    {
      path: '/artistes/nouveau',
      name: 'nouvel-artiste',
      component: () => import('../views/ArtisteFormView.vue'),
      meta: { title: 'Nouvel Artiste' }
    },
    {
      path: '/artistes/:id/modifier',
      name: 'modifier-artiste',
      component: () => import('../views/ArtisteFormView.vue'),
      props: true,
      meta: { title: 'Modifier Artiste' }
    },
    {
      path: '/artistes/:id/detail',
      name: 'detail-artiste',
      component: () => import('../views/ArtisteDetailView.vue'),
      props: true,
      meta: { title: 'Détail Artiste' }
    },
  ],
})

export default router
