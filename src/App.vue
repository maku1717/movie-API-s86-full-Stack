<script setup>
import NavbarPage from "./components/NavbarPage.vue";
import Footer from "./components/Footer.vue";
import { useGlobalStore } from "./stores/global";
const { user } = useGlobalStore();
</script>

<template>
  <div class="d-flex flex-column min-vh-100">
    <NavbarPage />
    <main class="flex-fill mb-5">
      <router-view />
    </main>
    <Footer v-if="user.token" />
  </div>
</template>

<style scoped>
</style>
