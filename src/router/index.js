import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import BphView from '../views/BphView.vue'
import PengurusView from '../views/PengurusView.vue'
import AnggotaView from '../views/AnggotaView.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
      meta: { title: 'Home' }
    },
    {
      path: '/bph',
      name: 'bph',
      component: BphView,
      meta: { title: 'BPH' }
    },
    {
      path: '/pengurus',
      name: 'pengurus',
      component: PengurusView,
      meta: { title: 'Pengurus' }
    },
    {
      path: '/anggota',
      name: 'anggota',
      component: AnggotaView,
      meta: { title: 'Anggota' }
    }
  ]
})

export default router
