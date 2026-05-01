import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import BphView from '../views/BphView.vue'
import PengurusView from '../views/PengurusView.vue'
import AnggotaView from '../views/AnggotaView.vue'
import GaleriView from '../views/GaleriView.vue'
import TentangView from '../views/TentangView.vue'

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
    },
    {
      path: '/galeri',
      name: 'galeri',
      component: GaleriView,
      meta: { title: 'Galeri' }
    },
    {
      path: '/tentang',
      name: 'tentang',
      component: TentangView,
      meta: { title: 'Tentang' }
    }
  ]
})

export default router
