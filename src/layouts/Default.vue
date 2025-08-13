<template>
  <q-layout view="lHh Lpr lFf">
    <!-- Main Content -->
    <Header />

    <q-page-container class="mb-16">
      <slot />
    </q-page-container>

    <q-footer reveal>
      <!-- <Footer /> -->
    </q-footer>
  </q-layout>
</template>

<script setup>
import { ref } from "vue";

const drawerOpen = ref(false); // Controls the visibility of the mobile drawer
</script>

<style scoped></style>
