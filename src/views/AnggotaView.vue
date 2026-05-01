<script setup>
import { ref, computed } from 'vue'
import BiodataCard from '../components/BiodataCard.vue'
import { anggotaList } from '../data/biodata'

const searchQuery = ref('')

const filteredList = computed(() => {
  const q = searchQuery.value.toLowerCase()
  if (!q) return anggotaList
  return anggotaList.filter(item =>
    item.nama.toLowerCase().includes(q) ||
    item.jabatan.toLowerCase().includes(q) ||
    item.divisi.toLowerCase().includes(q)
  )
})
</script>

<template>
  <section class="view-wrapper">
    <div class="view-head">
      <div>
        <h2 class="view-title">Anggota</h2>
        <p class="view-description">Relawan aktif yang bikin kegiatan jadi hidup.</p>
      </div>
      <div class="search-bar search-bar--compact">
        <svg class="search-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
        <input v-model="searchQuery" type="text" placeholder="Cari..." class="search-input" />
        <button v-if="searchQuery" @click="searchQuery = ''" class="search-clear" type="button">&times;</button>
      </div>
    </div>

    <BiodataCard v-for="item in filteredList" :key="item.nama" :item="item" />

    <div v-if="filteredList.length === 0" class="empty-state">
      <svg class="empty-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
      <p>Tidak ditemukan hasil untuk "<strong>{{ searchQuery }}</strong>"</p>
    </div>
  </section>
</template>
