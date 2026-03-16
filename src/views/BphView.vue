<script setup>
import BiodataCard from '../components/BiodataCard.vue'
import { bphList } from '../data/biodata'
</script>

<template>
  <section class="view-wrapper">
    <h2 class="view-title">BPH</h2>
    <p class="view-description">Tim inti penggerak Karang Taruna RW 12.</p>

    <BiodataCard v-for="item in bphList" :key="item.nama" :item="item" />
  </section>
</template>
