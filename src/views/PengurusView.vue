<script setup>
import BiodataCard from '../components/BiodataCard.vue'
import { pengurusList } from '../data/biodata'
</script>

<template>
  <section class="view-wrapper">
    <h2 class="view-title">Pengurus</h2>
    <p class="view-description">Tim pelaksana program harian dan kegiatan lapangan.</p>

    <BiodataCard v-for="item in pengurusList" :key="item.nama" :item="item" />
  </section>
</template>
