<template>
  <nav class="navbar navbar-expand-lg navbar-dark bg-secondary shadow">
    <div class="container">
      <router-link
        to="/"
        class="navbar-brand d-flex align-items-center"
        @click="$router.push(user.email ? '/movies' : '/')"
      >
        <i class="bi bi-film me-2 fs-3"></i>
        <span class="fw-bold">MovieBox</span>
      </router-link>
      <button
        class="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navbarNav"
        aria-controls="navbarNav"
        aria-expanded="false"
        aria-label="Toggle navigation"
      >
        <span class="navbar-toggler-icon"></span>
      </button>
      <div class="collapse navbar-collapse" id="navbarNav">
        <ul class="navbar-nav me-auto mb-2 mb-lg-0">
          <li class="nav-item">
            <router-link to="/" class="nav-link" v-if="!user.token">
              <i class="bi bi-house me-1"></i>Home
            </router-link>
          </li>
          <li v-if="user.email" class="nav-item">
            <router-link to="/movies" class="nav-link">
              <i class="bi bi-collection-play me-1"></i>Movies
            </router-link>
          </li>
          <li v-if="user.isAdmin" class="nav-item">
            <router-link to="/movie" class="nav-link">
              <i class="bi bi-gear me-1"></i>Admin
            </router-link>
          </li>
        </ul>
        <ul class="navbar-nav">
          <li v-if="!user.email" class="nav-item">
            <router-link to="/login" class="nav-link">Login</router-link>
          </li>
          <li v-if="!user.email" class="nav-item">
            <router-link to="/register" class="nav-link">Register</router-link>
          </li>
          <li v-if="user.email" class="nav-item dropdown">
            <a
              class="nav-link dropdown-toggle"
              href="#"
              id="userDropdown"
              role="button"
              data-bs-toggle="dropdown"
              aria-expanded="false"
            >
              <i class="bi bi-person-circle me-1"></i>{{ user.email }}
            </a>
            <ul class="dropdown-menu" aria-labelledby="userDropdown">
              <li>
                <button @click="logout" class="dropdown-item">Logout</button>
              </li>
            </ul>
          </li>
        </ul>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { useRouter } from "vue-router";
import { useGlobalStore } from "../stores/global";

const router = useRouter();
const globalStore = useGlobalStore();
const user = globalStore.user;

const logout = () => {
  localStorage.removeItem("token");
  Object.assign(user, {
    token: null,
    email: null,
    isAdmin: null,
    firstName: null,
    lastName: null,
    mobileNo: null,
    isLoading: false,
  });
  router.push("/");
};
</script>

<style scoped>
.navbar-brand {
  font-size: 1.5rem;
  transition: transform 0.3s ease;
}

.navbar-brand:hover {
  transform: scale(1.05);
}

.dropdown-menu {
  border: none;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
}
</style>
