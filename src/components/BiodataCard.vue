<script setup>
defineProps({
  item: {
    type: Object,
    required: true
  }
})
</script>

<template>
  <article class="bio-card">
    <div class="bio-top">
      <img :src="item.foto" :alt="`Foto ${item.nama}`" class="bio-photo" />

      <div class="bio-head-copy">
        <div class="bio-heading">
          <h3>{{ item.nama }}</h3>
          <span class="bio-badge">{{ item.divisi }}</span>
        </div>
        <p class="bio-role">{{ item.jabatan }}</p>
      </div>
    </div>

    <div class="bio-details">
      <p><strong>Kontak</strong><a :href="`tel:${item.kontak}`" class="inline-link">{{ item.kontak }}</a></p>
      <p><strong>Alamat</strong><span>{{ item.alamat }}</span></p>
    </div>

    <p class="bio-note"><strong>Note:</strong> {{ item.note }}</p>
  </article>
</template>
