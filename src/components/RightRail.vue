<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()

const railContentByRoute = {
  home: {
    kicker: 'WEEKLY CHALLENGE',
    title: 'Gerakin Lingkungan',
    text: 'Target minggu ini: ajak minimal 2 teman ikut kegiatan Karang Taruna.',
    button: 'Hubungi Ketua',
    action: {
      type: 'tel',
      target: '0812-1111-2222'
    },
    agenda: [
      'Minggu, 08.00 - Kerja bakti & bersih pos ronda',
      'Rabu, 19.30 - Rapat santai program Ramadan',
      'Sabtu, 16.00 - Mini futsal antar RT'
    ],
    quote: 'Komunitas kuat bukan karena banyak orang, tapi karena banyak yang peduli.',
    footer: 'Gas terus, kecil-kecil jadi gerakan besar.'
  },
  bph: {
    kicker: 'BPH FOCUS',
    title: 'Prioritas Bulan Ini',
    text: 'Finalisasi kalender kegiatan triwulan dan sinergi lintas divisi.',
    button: 'Kirim Usulan',
    action: {
      type: 'mailto',
      target:
        'mailto:karangtaruna.rw12@example.com?subject=Usulan%20Program%20Karang%20Taruna&body=Halo%20BPH%2C%20saya%20punya%20usulan%20program%3A%0A'
    },
    agenda: [
      'Senin, 20.00 - Evaluasi kas & laporan',
      'Kamis, 19.30 - Sinkronisasi agenda pengurus',
      'Sabtu, 09.00 - Briefing kegiatan warga'
    ],
    quote: 'Kepemimpinan bukan paling depan, tapi paling bertanggung jawab.',
    footer: 'BPH solid, eksekusi makin cepat.'
  },
  pengurus: {
    kicker: 'PENGURUS MODE',
    title: 'Eksekusi Lapangan',
    text: 'Minggu ini fokus eksekusi event olahraga dan konten publikasi.',
    button: 'Chat Koordinator',
    action: {
      type: 'external',
      target: 'https://wa.me/6281381817001?text=Halo%2C%20saya%20siap%20bantu%20kegiatan%20minggu%20ini.'
    },
    agenda: [
      'Selasa, 18.30 - Produksi konten flyer',
      'Jumat, 20.00 - Gladi acara internal',
      'Minggu, 15.30 - Pelaksanaan mini event'
    ],
    quote: 'Rencana bagus itu penting, tapi eksekusi tepat waktu itu juara.',
    footer: 'Tim lapangan siap gas kapan pun.'
  },
  anggota: {
    kicker: 'ANGGOTA AKTIF',
    title: 'Aksi Mingguan',
    text: 'Open volunteer untuk dokumentasi, logistik, dan publikasi kegiatan.',
    button: 'Daftar Volunteer',
    action: {
      type: 'external',
      target: 'https://wa.me/6281910102001?text=Halo%2C%20saya%20mau%20gabung%20jadi%20volunteer%20Karang%20Taruna.'
    },
    agenda: [
      'Rabu, 16.00 - Workshop desain poster',
      'Jumat, 19.00 - Brief volunteer event',
      'Minggu, 07.30 - Posko support kegiatan'
    ],
    quote: 'Gerakan besar selalu dimulai dari orang-orang yang mau ikut bantu.',
    footer: 'Setiap anggota punya peran penting.'
  }
}

const currentRail = computed(() => railContentByRoute[route.name] ?? railContentByRoute.home)

const actionHint = computed(() => {
  const actionType = currentRail.value.action?.type

  if (actionType === 'tel') {
    return 'Aksi ini akan membuka panggilan telepon.'
  }
  if (actionType === 'mailto') {
    return 'Aksi ini akan membuka aplikasi email dengan template usulan.'
  }

  return 'Aksi ini akan membuka WhatsApp Web/tab baru.'
})

const handleAction = () => {
  const action = currentRail.value.action
  if (!action?.target) {
    return
  }

  if (action.type === 'tel' || action.type === 'mailto') {
    window.location.href = action.target
    return
  }

  window.open(action.target, '_blank', 'noopener,noreferrer')
}
</script>

<template>
  <aside class="right-rail" aria-label="Informasi tambahan">
    <section class="rail-card rail-card-highlight">
      <p class="rail-kicker">{{ currentRail.kicker }}</p>
      <h3 class="rail-title">{{ currentRail.title }}</h3>
      <p class="rail-text">{{ currentRail.text }}</p>
      <button class="rail-btn" type="button" @click="handleAction">
        {{ currentRail.button }}
      </button>
      <p class="rail-action-hint">{{ actionHint }}</p>
    </section>

    <section class="rail-card">
      <h3 class="rail-title">Agenda Dekat</h3>
      <ul class="rail-list">
        <li v-for="agenda in currentRail.agenda" :key="agenda">
          <span class="rail-dot"></span>
          {{ agenda }}
        </li>
      </ul>
    </section>

    <section class="rail-card">
      <h3 class="rail-title">Mood Booster</h3>
      <p class="rail-quote">"{{ currentRail.quote }}"</p>
      <p class="rail-text">{{ currentRail.footer }}</p>
    </section>
  </aside>
</template>
