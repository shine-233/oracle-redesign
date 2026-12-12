import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import App from './App.vue'
import './styles/global.css'

import HomeView from './views/HomeView.vue'
import ChartView from './views/ChartView.vue'
import ZiweiView from './views/ZiweiView.vue'
import DailySignView from './views/DailySignView.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: HomeView },
    { path: '/chart', component: ChartView },
    { path: '/ziwei', component: ZiweiView },
    { path: '/daily', component: DailySignView },
  ],
  scrollBehavior: () => ({ top: 0 }),
})

createApp(App).use(router).mount('#app')
