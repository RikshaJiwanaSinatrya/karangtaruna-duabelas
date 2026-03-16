<script setup>
import BiodataCard from '../components/BiodataCard.vue'
import { anggotaList } from '../data/biodata'
</script>

<template>
  <section class="view-wrapper">
    <h2 class="view-title">Anggota</h2>
    <p class="view-description">Relawan aktif yang bikin kegiatan jadi hidup.</p>

    <BiodataCard v-for="item in anggotaList" :key="item.nama" :item="item" />
  </section>
</template>
