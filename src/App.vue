<script setup>
import { watch } from 'vue'
import { RouterView, useRoute } from 'vue-router'
import SidebarMenu from './components/SidebarMenu.vue'
import RightRail from './components/RightRail.vue'

const route = useRoute()

watch(
  () => route.meta.title,
  (title) => {
    document.title = title ? `${title} | Karang Taruna RW 12` : 'Karang Taruna RW 12'
  },
  { immediate: true }
)
</script>

<template>
  <div class="app-layout">
    <SidebarMenu />

    <main class="main-content">
      <section class="content-pane">
        <RouterView v-slot="{ Component, route: currentRoute }">
          <Transition name="page" mode="out-in">
            <component :is="Component" :key="currentRoute.fullPath" />
          </Transition>
        </RouterView>
      </section>

      <RightRail />
    </main>
  </div>
</template>
