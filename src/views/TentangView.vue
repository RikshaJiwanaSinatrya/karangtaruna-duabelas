<script setup>
import { computed } from 'vue'
import { bphList, pengurusList, anggotaList } from '../data/biodata'

const totalAnggota = computed(() => bphList.length + pengurusList.length + anggotaList.length)

const divisiStats = computed(() => {
  const map = {}
  ;[...bphList, ...pengurusList, ...anggotaList].forEach(item => {
    map[item.divisi] = (map[item.divisi] || 0) + 1
  })
  return Object.entries(map)
    .sort((a, b) => b[1] - a[1])
    .map(([divisi, count]) => ({ divisi, count }))
})

const programKegiatan = [
  { icon: 'sport', title: 'Olahraga', desc: 'Turnamen futsal, basket, dan bulu tangkis antar RT setiap bulan.' },
  { icon: 'social', title: 'Sosial', desc: 'Bakti sosial, bazar amal, dan bantuan untuk warga yang membutuhkan.' },
  { icon: 'event', title: 'Event', desc: 'Peringatan hari besar, pentas seni, dan kegiatan pemuda kreatif.' },
  { icon: 'tech', title: 'Digital', desc: 'Pelatihan desain, fotografi, dan pengelolaan media sosial.' },
  { icon: 'green', title: 'Lingkungan', desc: 'Kerja bakti, penghijauan, dan program kebersihan RW 12.' },
  { icon: 'edu', title: 'Edukasi', desc: 'Workshop, seminar, dan mentoring untuk pengembangan diri pemuda.' }
]

const visiMisi = {
  visi: 'Menjadi wadah pemuda RW 12 yang aktif, kreatif, dan berdaya saing tinggi dalam membangun lingkungan yang solid dan produktif.',
  misi: [
    'Mengembangkan potensi pemuda melalui program yang relevan',
    'Mempererat tali silaturahmi antar warga RW 12',
    'Mendorong partisipasi aktif pemuda dalam kegiatan sosial',
    'Membangun ekosistem digital untuk komunikasi dan informasi'
  ]
}
</script>

<template>
  <section class="view-wrapper">
    <div class="hero-panel hero-panel--about">
      <p class="hero-tag">Tentang Kami</p>
      <h2 class="view-title">Karang Taruna RW 12</h2>
      <p class="view-description">
        Organisasi kepemudaan yang bergerak di bidang sosial, olahraga, kreativitas, dan pemberdayaan masyarakat di lingkungan RW 12.
      </p>
    </div>

    <div class="about-grid">
      <div class="about-card about-card--wide">
        <h3 class="about-card-title">Visi</h3>
        <p class="about-card-text">{{ visiMisi.visi }}</p>
      </div>

      <div class="about-card">
        <h3 class="about-card-title">Misi</h3>
        <ul class="about-list">
          <li v-for="(m, i) in visiMisi.misi" :key="i">
            <span class="about-list-dot"></span>
            {{ m }}
          </li>
        </ul>
      </div>

      <div class="about-card">
        <h3 class="about-card-title">Statistik Anggota</h3>
        <div class="stat-row">
          <span class="stat-num stat-num--lg">{{ totalAnggota }}</span>
          <span class="stat-label">Total Anggota</span>
        </div>
        <div class="divisi-breakdown">
          <div v-for="d in divisiStats" :key="d.divisi" class="divisi-item">
            <span class="divisi-name">{{ d.divisi }}</span>
            <span class="divisi-count">{{ d.count }}</span>
          </div>
        </div>
      </div>
    </div>

    <h3 class="section-heading">Program & Kegiatan</h3>
    <div class="program-grid">
      <div v-for="p in programKegiatan" :key="p.title" class="program-card">
        <div class="program-icon">
          <template v-if="p.icon === 'sport'">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>
          </template>
          <template v-else-if="p.icon === 'social'">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>
          </template>
          <template v-else-if="p.icon === 'event'">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>
          </template>
          <template v-else-if="p.icon === 'tech'">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg>
          </template>
          <template v-else-if="p.icon === 'green'">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 22V8"/><path d="M5 12c0-4.97 3.13-7 7-7s7 2.03 7 7"/><path d="M12 12c-3 0-5-1-5-3 0-1.1.9-2 2-2"/><path d="M12 12c3 0 5-1 5-3 0-1.1-.9-2-2-2"/></svg>
          </template>
          <template v-else>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>
          </template>
        </div>
        <h4 class="program-title">{{ p.title }}</h4>
        <p class="program-desc">{{ p.desc }}</p>
      </div>
    </div>

    <div class="about-cta">
      <h3 class="about-cta-title">Mau ikut gabung?</h3>
      <p class="about-cta-text">Hubungi kami lewat WhatsApp atau datang langsung ke pos RW 12. Semua pemuda usia 13-45 tahun welcome!</p>
      <a href="https://wa.me/6281211112222?text=Halo%2C%20saya%20mau%20gabung%20Karang%20Taruna%20RW%2012" target="_blank" rel="noopener noreferrer" class="btn btn--primary">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="20" height="20"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/></svg>
        Hubungi via WhatsApp
      </a>
    </div>
  </section>
</template>
