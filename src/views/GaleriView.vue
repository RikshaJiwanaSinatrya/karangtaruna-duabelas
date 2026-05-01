<script setup>
import { ref } from 'vue'

const galleryItems = [
  { id: 1, title: 'Kerja Bakti Bersama', date: '2026-04-05', desc: 'Bersih lingkungan RW 12 menyambut Ramadan', img: 'https://images.unsplash.com/photo-1559027615-cd4628902d42?w=600&h=400&fit=crop' },
  { id: 2, title: 'Turnamen Futsal Antar RT', date: '2026-03-22', desc: '8 tim bertanding di lapangan RW 12', img: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=600&h=400&fit=crop' },
  { id: 3, title: 'Rapat Koordinasi Bulanan', date: '2026-03-15', desc: 'Planning event triwulan kedua', img: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=600&h=400&fit=crop' },
  { id: 4, title: 'Bazar Amal Warga', date: '2026-02-28', desc: 'Penggalangan dana untuk warga yang membutuhkan', img: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=600&h=400&fit=crop' },
  { id: 5, title: 'Pelatihan Desain Grafis', date: '2026-02-14', desc: 'Workshop Canva dan Figma untuk pemuda RW 12', img: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=600&h=400&fit=crop' },
  { id: 6, title: 'Senam Pagi Bersama', date: '2026-02-01', desc: 'Aktivitas sehat hari minggu di lapangan', img: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=600&h=400&fit=crop' },
  { id: 7, title: 'Peringatan Hari Pahlawan', date: '2026-11-10', desc: 'Upacara dan lomba antar pemuda', img: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=600&h=400&fit=crop' },
  { id: 8, title: 'Tanam Pohon Lingkungan', date: '2026-01-20', desc: 'Program penghijauan di area RW 12', img: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=600&h=400&fit=crop' }
]

const selectedImage = ref(null)

const openLightbox = (item) => {
  selectedImage.value = item
}

const closeLightbox = () => {
  selectedImage.value = null
}
</script>

<template>
  <section class="view-wrapper">
    <h2 class="view-title">Galeri Kegiatan</h2>
    <p class="view-description">Momen-momen seru dari berbagai kegiatan Karang Taruna RW 12.</p>

    <div class="gallery-grid">
      <div v-for="item in galleryItems" :key="item.id" class="gallery-card" @click="openLightbox(item)">
        <div class="gallery-img-wrapper">
          <img :src="item.img" :alt="item.title" loading="lazy" />
          <div class="gallery-overlay">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>
          </div>
        </div>
        <div class="gallery-info">
          <h4 class="gallery-title">{{ item.title }}</h4>
          <p class="gallery-date">{{ new Date(item.date).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }) }}</p>
          <p class="gallery-desc">{{ item.desc }}</p>
        </div>
      </div>
    </div>

    <Teleport to="body">
      <Transition name="lightbox">
        <div v-if="selectedImage" class="lightbox-backdrop" @click.self="closeLightbox">
          <button class="lightbox-close" type="button" @click="closeLightbox">&times;</button>
          <div class="lightbox-content">
            <img :src="selectedImage.img" :alt="selectedImage.title" />
            <div class="lightbox-caption">
              <h3>{{ selectedImage.title }}</h3>
              <p>{{ selectedImage.desc }}</p>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>
  </section>
</template>
