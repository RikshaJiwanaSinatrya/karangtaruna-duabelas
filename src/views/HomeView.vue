<script setup>
import { ref, computed } from 'vue'
import BiodataCard from '../components/BiodataCard.vue'
import { bphList, pengurusList, anggotaList } from '../data/biodata'

const searchQuery = ref('')

const filterItems = (list) => {
  const q = searchQuery.value.toLowerCase()
  if (!q) return list
  return list.filter(item =>
    item.nama.toLowerCase().includes(q) ||
    item.jabatan.toLowerCase().includes(q) ||
    item.divisi.toLowerCase().includes(q)
  )
}

const filteredBph = computed(() => filterItems(bphList))
const filteredPengurus = computed(() => filterItems(pengurusList))
const filteredAnggota = computed(() => filterItems(anggotaList))

const totalCount = computed(() =>
  bphList.length + pengurusList.length + anggotaList.length
)

const filteredCount = computed(() =>
  filteredBph.value.length + filteredPengurus.value.length + filteredAnggota.value.length
)
</script>

<template>
  <section class="view-wrapper">
    <div class="hero-panel">
      <p class="hero-tag">Karang Taruna RW 12</p>
      <h2 class="view-title">Ruang Biodata Tim</h2>
      <p class="view-description">
        Tempat kenalan cepat sama tim BPH, pengurus, dan anggota. Vibes santai, data lengkap, dan gampang diakses.
      </p>

      <div class="hero-stats">
        <div class="stat-box">
          <span class="stat-num">{{ bphList.length }}</span>
          <span class="stat-label">BPH</span>
        </div>
        <div class="stat-box">
          <span class="stat-num">{{ pengurusList.length }}</span>
          <span class="stat-label">Pengurus</span>
        </div>
        <div class="stat-box">
          <span class="stat-num">{{ anggotaList.length }}</span>
          <span class="stat-label">Anggota</span>
        </div>
        <div class="stat-box stat-box--accent">
          <span class="stat-num">{{ totalCount }}</span>
          <span class="stat-label">Total</span>
        </div>
      </div>
    </div>

    <div class="search-bar">
      <svg class="search-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
      <input v-model="searchQuery" type="text" placeholder="Cari nama, jabatan, atau divisi..." class="search-input" />
      <button v-if="searchQuery" @click="searchQuery = ''" class="search-clear" type="button">&times;</button>
    </div>

    <p v-if="searchQuery" class="search-result-info">Ditemukan {{ filteredCount }} dari {{ totalCount }} anggota</p>

    <div v-if="filteredBph.length" class="section-group">
      <h3 class="section-heading">BPH</h3>
      <BiodataCard v-for="item in filteredBph" :key="item.nama" :item="item" />
    </div>

    <div v-if="filteredPengurus.length" class="section-group">
      <h3 class="section-heading">Pengurus</h3>
      <BiodataCard v-for="item in filteredPengurus" :key="item.nama" :item="item" />
    </div>

    <div v-if="filteredAnggota.length" class="section-group">
      <h3 class="section-heading">Anggota</h3>
      <BiodataCard v-for="item in filteredAnggota" :key="item.nama" :item="item" />
    </div>

    <div v-if="searchQuery && filteredCount === 0" class="empty-state">
      <svg class="empty-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/><path d="M8 8l6 6M14 8l-6 6"/></svg>
      <p>Tidak ditemukan hasil untuk "<strong>{{ searchQuery }}</strong>"</p>
    </div>
  </section>
</template>
