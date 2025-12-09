<template>
  <div class="moviebox-wrapper">
    <!-- 🔥 MovieBox Header -->
    <!-- <header
      class="moviebox-header d-flex align-items-center justify-content-between"
    >
      <div>
        <router-link to="/" class="btn btn-outline-light me-2"
          >Home</router-link
        >
        <router-link to="/profile" class="btn btn-warning">Profile</router-link>
      </div>
    </header> -->
    <div class="logo-section d-flex align-items-center justify-content-center">
      <h1 class="mb-0 ms-2 fw-bold text-danger">
        <i class="fa-solid fa-clapperboard moviebox-icon"></i>MovieBox
      </h1>
    </div>

    <!-- 🔎 Search Bar -->
    <div class="search-section mt-4">
      <input
        type="text"
        v-model="searchQuery"
        class="search-input"
        placeholder="Search movies..."
      />
    </div>

    <!-- 🎭 Future Feature: Filter Categories -->
    <div class="filter-section mt-3">
      <button
        v-for="genre in genres"
        :key="genre"
        class="btn filter-btn"
        :class="{ active: activeGenre === genre }"
        @click="setGenre(genre)"
      >
        {{ genre }}
      </button>
    </div>

    <div class="container mt-4">
      <!-- 📌 Movie List -->
      <div v-if="!isLoading" class="row">
        <div
          v-for="movie in filteredMovies"
          :key="movie._id"
          class="col-lg-4 col-md-6 mb-4"
        >
          <div class="card movie-card shadow-lg">
            <img
              :src="movie.imageUrl || '/vite.svg'"
              class="card-img-top movie-img"
              alt="Movie Image"
            />

            <div class="card-body text-light">
              <h5 class="movie-title">{{ movie.title }}</h5>

              <p class="movie-desc">{{ movie.description }}</p>

              <p class="release-year">
                <small>Released: {{ movie.year }}</small>
              </p>

              <router-link
                :to="'/movies/' + movie._id"
                class="btn btn-primary w-100"
              >
                View Movie
              </router-link>

              <button
                v-if="user.isAdmin"
                @click="deleteMovie(movie._id)"
                class="btn btn-danger mt-2 w-100"
              >
                Delete Movie
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Loading State -->
      <div v-else class="text-center py-5">
        <div class="spinner-border text-warning"></div>
        <p class="mt-2 text-light">Loading movies...</p>
      </div>

      <!-- Admin Button -->
      <div class="text-center mt-4" v-if="user.isAdmin">
        <router-link to="/movie" class="btn btn-success"
          >Manage Movies</router-link
        >
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import api from "../api";
import { useRouter } from "vue-router";
import { useGlobalStore } from "../stores/global";

const router = useRouter();
const globalStore = useGlobalStore();
const user = globalStore.user;

const movies = ref([]);
const isLoading = ref(true);

const searchQuery = ref("");
const genres = ["All", "Action", "Comedy", "Drama", "Romance", "Sci-Fi"];
const activeGenre = ref("All");

const setGenre = (genre) => {
  activeGenre.value = genre;
};

const fetchMovies = async () => {
  try {
    const { data } = await api.get("movies/getMovies");
    movies.value = data.movies;
  } catch (error) {
    console.error("Error fetching movies:", error);
  } finally {
    isLoading.value = false;
  }
};

const filteredMovies = computed(() => {
  return movies.value.filter((movie) => {
    const matchesSearch = movie.title
      .toLowerCase()
      .includes(searchQuery.value.toLowerCase());

    const matchesGenre =
      activeGenre.value === "All" || movie.genre === activeGenre.value;

    return matchesSearch && matchesGenre;
  });
});

const deleteMovie = async (id) => {
  if (confirm("Delete this movie?")) {
    try {
      await api.delete(`movies/deleteMovie/${id}`);
      fetchMovies();
    } catch (error) {
      console.error("Error deleting:", error);
    }
  }
};

onMounted(() => {
  if (!user.email) {
    router.push("/login");
  } else {
    fetchMovies();
  }
});
</script>

<style scoped>
.moviebox-wrapper {
  background: #1b1b1b;
  min-height: 100vh;
  padding-bottom: 50px;
}

.moviebox-header {
  background: #111;
  padding: 15px 25px;
  border-bottom: 2px solid #f44336;
}

.moviebox-logo {
  width: 45px;
  height: 45px;
}

.search-section {
  width: 100%;
  display: flex;
  justify-content: center;
}

.search-input {
  width: 60%;
  background: #111;
  border: 1px solid #333;
  padding: 12px 16px;
  color: #fff;
  border-radius: 30px;
  transition: 0.3s ease;
}

.search-input:focus {
  outline: none;
  border-color: #e50914;
  box-shadow: 0 0 10px rgba(229, 9, 20, 0.6);
  background: #1b1b1b;
}

.filter-section {
  display: flex;
  justify-content: center;
  gap: 10px;
  flex-wrap: wrap;
}

.filter-btn {
  background: #2a2a2a;
  color: white;
  border-radius: 20px;
  padding: 5px 15px;
  transition: 0.3s;
}

.filter-btn.active,
.filter-btn:hover {
  background: #f44336;
  color: white;
}

.movie-card {
  background: #222;
  border-radius: 15px;
  overflow: hidden;
  transition: 0.3s;
}

.movie-card:hover {
  transform: scale(1.05);
  box-shadow: 0 8px 30px rgba(255, 68, 68, 0.3);
}

.movie-img {
  height: 250px;
  width: 100%;
  object-fit: cover;
}

.movie-title {
  color: #ff4444;
  font-weight: 700;
  font-size: 1.3rem;
}

.movie-desc {
  height: 60px;
  overflow: hidden;
  color: #ccc;
}

.release-year {
  color: #aaa;
  font-size: 0.9rem;
}
</style>
