/**
 * router/index.js
 *
 * Configuração do Vue Router com hash history (funciona sem servidor —
 * ideal para deploy estático em GitHub Pages, Netlify etc.).
 */

import { createRouter, createWebHashHistory } from 'vue-router'
import { useGameStore } from '@/stores/game'

// Lazy-loading das views para melhorar o tempo de carregamento inicial
const HomeView  = () => import('@/views/HomeView.vue')
const SetupView = () => import('@/views/SetupView.vue')
const GameView  = () => import('@/views/GameView.vue')
const EndView   = () => import('@/views/EndView.vue')

const routes = [
  {
    path:      '/',
    name:      'home',
    component: HomeView,
  },
  {
    path:      '/setup',
    name:      'setup',
    component: SetupView,
  },
  {
    path:      '/game',
    name:      'game',
    component: GameView,
    // Guard: redireciona para home se não houver partida ativa
    beforeEnter: () => {
      const store = useGameStore()
      if (!store.players.length) return { name: 'home' }
    },
  },
  {
    path:      '/end',
    name:      'end',
    component: EndView,
    beforeEnter: () => {
      const store = useGameStore()
      if (!store.players.length) return { name: 'home' }
    },
  },
  // Rota curinga — redireciona qualquer caminho desconhecido para home
  {
    path:     '/:pathMatch(.*)*',
    redirect: '/',
  },
]

export default createRouter({
  history:      createWebHashHistory(),
  routes,
  scrollBehavior: () => ({ top: 0 }),
})
