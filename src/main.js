/**
 * main.js — entry point da aplicação Vue.
 *
 * Ordem de configuração:
 *   1. Cria a app Vue
 *   2. Registra o Pinia (gerenciamento de estado)
 *   3. Registra o Vue Router (navegação)
 *   4. Importa estilos globais
 *   5. Monta no #app
 */

import { createApp }   from 'vue'
import { createPinia } from 'pinia'

import App    from './App.vue'
import router from './router'

import './assets/main.css'

createApp(App)
  .use(createPinia())
  .use(router)
  .mount('#app')
