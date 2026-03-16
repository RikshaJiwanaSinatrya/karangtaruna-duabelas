<script setup>
import BiodataCard from '../components/BiodataCard.vue'
import { anggotaList, bphList, pengurusList, spotlight } from '../data/biodata'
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
      </div>
    </div>

    <BiodataCard :item="spotlight" />
  </section>
</template>
