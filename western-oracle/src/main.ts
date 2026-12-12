import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import App from './App.vue'
import './styles/global.css'

import HomeView from './views/HomeView.vue'
import TarotView from './views/TarotView.vue'
import AstrologyView from './views/AstrologyView.vue'
import NumerologyView from './views/NumerologyView.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: HomeView },
    { path: '/tarot', component: TarotView },
    { path: '/astrology', component: AstrologyView },
    { path: '/numerology', component: NumerologyView },
  ],
  scrollBehavior: () => ({ top: 0 }),
})

createApp(App).use(router).mount('#app')
