<template>
  <div>
    <!-- Hero Section -->
    <section
      class="hero bg-gradient-to-r from-blue-500 to-purple-600 text-white py-5"
    >
      <div class="container">
        <div class="row align-items-center">
          <div class="col-lg-6 text-center text-lg-start">
            <i class="bi bi-film display-1 mb-3 animate-pulse"></i>
            <h1 class="display-4 fw-bold">Welcome to MovieBox</h1>
            <p class="lead mb-4">
              Discover, review, and discuss your favorite movies with our
              amazing community!
            </p>
            <div class="d-flex justify-content-center justify-content-lg-start">
              <router-link
                v-if="!user.email"
                to="/register"
                class="btn btn-light btn-lg me-3"
              >
                Get Started
              </router-link>
              <router-link
                v-if="user.email"
                to="/movies"
                class="btn btn-outline-light btn-lg me-3"
              >
                Explore Movies
              </router-link>
              <button @click="toggleTheme" class="btn btn-outline-light btn-lg">
                <i :class="themeIcon"></i> Toggle Theme
              </button>
            </div>
          </div>
          <div class="col-lg-6 text-center mt-4 mt-lg-0">
            <div class="position-relative">
              <!-- <img
                src=""
                alt="Movie Icon"
                class="img-fluid floating-image"
                style="max-width: 300px"
              /> -->
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Features Section -->
    <section class="features py-5 bg-light">
      <div class="container">
        <h2 class="text-center mb-5">Why Choose MovieBox?</h2>
        <div class="row">
          <div class="col-md-4 mb-4">
            <div class="card h-100 border-0 shadow-sm card-hover">
              <div class="card-body text-center">
                <i
                  class="bi bi-collection-play-fill text-primary fs-1 mb-3"
                ></i>
                <h5 class="card-title">Curated Movies</h5>
                <p class="card-text">
                  Explore a wide collection of movies with detailed information
                  and reviews.
                </p>
              </div>
            </div>
          </div>
          <div class="col-md-4 mb-4">
            <div class="card h-100 border-0 shadow-sm card-hover">
              <div class="card-body text-center">
                <i class="bi bi-chat-dots-fill text-success fs-1 mb-3"></i>
                <h5 class="card-title">Community Comments</h5>
                <p class="card-text">
                  Share your opinions and discuss movies with fellow
                  enthusiasts.
                </p>
              </div>
            </div>
          </div>
          <div class="col-md-4 mb-4">
            <div class="card h-100 border-0 shadow-sm card-hover">
              <div class="card-body text-center">
                <i class="bi bi-star-fill text-warning fs-1 mb-3"></i>
                <h5 class="card-title">Rate & Review</h5>
                <p class="card-text">
                  Rate movies and leave honest reviews to help others discover
                  great films.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Recent Movies Section (if logged in) -->
    <!-- <section v-if="user.email" class="recent-movies py-5">
      <div class="container">
        <h2 class="text-center mb-5">Latest Movies</h2>
        <div v-if="movies.length > 0" class="row">
          <div
            v-for="movie in movies.slice(0, 6)"
            :key="movie._id"
            class="col-lg-4 col-md-6 mb-4"
          >
            <div class="card h-100 shadow movie-card">
              <img
                :src="movie.imageUrl || '/vite.svg'"
                class="card-img-top"
                alt="Movie Poster"
                style="height: 200px; object-fit: cover"
              />
              <div class="card-body">
                <h6 class="card-title">{{ movie.title }}</h6>
                <p class="card-text small">
                  {{ movie.description.substring(0, 100) }}...
                </p>
                <router-link
                  :to="'/movies/' + movie._id"
                  class="btn btn-primary btn-sm"
                >
                  View Details
                </router-link>
              </div>
            </div>
          </div>
        </div>
        <div v-else class="text-center">
          <spinner v-if="loading" class="text-primary"></spinner>
          <p v-else>No movies available.</p>
        </div>
      </div>
    </section> -->
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { useRouter } from "vue-router";
import api from "../api";
import { useGlobalStore } from "../stores/global";

const router = useRouter();
const globalStore = useGlobalStore();
const user = globalStore.user;
const movies = ref([]);
const themeIcon = ref("bi bi-sun-fill");
const loading = ref(false);

const fetchMovies = async () => {
  if (!user.email) return;
  loading.value = true;
  try {
    const { data } = await api.get("/getMovies");
    movies.value = data.movies;
  } catch (error) {
    console.error("Failed to fetch movies:", error);
  } finally {
    loading.value = false;
  }
};

const toggleTheme = () => {
  const theme = localStorage.getItem("theme") || "light";
  const newTheme = theme === "dark" ? "light" : "dark";
  localStorage.setItem("theme", newTheme);
  document.body.className = newTheme === "dark" ? "bg-dark text-light" : "";
  themeIcon.value = newTheme === "dark" ? "bi bi-moon-fill" : "bi bi-sun-fill";
};

onMounted(() => {
  fetchMovies();
});
</script>

<style scoped>
.hero {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  min-height: 80vh;
  display: flex;
  align-items: center;
}

.animate-pulse {
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0%,
  100% {
    opacity: 1;
  }
  50% {
    opacity: 0.7;
  }
}

.floating-image {
  animation: float 3s ease-in-out infinite;
}

@keyframes float {
  0%,
  100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-10px);
  }
}

.card-hover:hover {
  transform: translateY(-5px);
  transition: transform 0.3s ease;
}

.movie-card:hover {
  transform: scale(1.03);
  transition: transform 0.3s ease;
}
</style>
