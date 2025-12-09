<template>
  <div class="admin-container">
    <h1 class="admin-title">🎬 Admin Panel – Manage Movies</h1>

    <div class="row g-4">
      <!-- Left Side Form -->
      <div class="col-lg-6">
        <div class="admin-card">
          <div class="admin-card-header">
            {{ editingMovie ? "Edit Movie" : "Add New Movie" }}
          </div>

          <div class="admin-card-body">
            <form @submit.prevent="saveMovie">
              <!-- Title -->
              <div class="mb-3">
                <label class="form-label">Title</label>
                <input
                  type="text"
                  class="form-input"
                  v-model="movieForm.title"
                  required
                />
              </div>

              <!-- Description -->
              <div class="mb-3">
                <label class="form-label">Description</label>
                <textarea
                  class="form-input textarea"
                  v-model="movieForm.description"
                  rows="3"
                  required
                ></textarea>
              </div>

              <!-- Year -->
              <div class="mb-3">
                <label class="form-label">Release Year</label>
                <input
                  type="number"
                  class="form-input"
                  v-model="movieForm.year"
                  required
                />
              </div>

              <!-- Poster URL -->
              <div class="mb-3">
                <label class="form-label">Image URL</label>
                <input
                  type="url"
                  class="form-input"
                  v-model="movieForm.imageUrl"
                />
              </div>

              <!-- Genre -->
              <div class="mb-3">
                <label class="form-label">Genre</label>
                <select class="form-input" v-model="movieForm.genre">
                  <option v-for="genre in genres" :key="genre" :value="genre">
                    {{ genre }}
                  </option>
                </select>
              </div>

              <!-- Buttons -->
              <div class="mt-3">
                <button
                  type="submit"
                  class="btn-save"
                  :disabled="isSubmitting"
                  id="addMovie"
                >
                  <span
                    v-if="isSubmitting"
                    class="spinner-border spinner-border-sm me-2"
                  ></span>
                  {{ editingMovie ? "Update" : "Add" }} Movie
                </button>

                <button
                  v-if="editingMovie"
                  type="button"
                  @click="resetForm"
                  class="btn-cancel"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      <!-- Right Side Movie List -->
      <div class="col-lg-6">
        <div class="admin-card movie-list-card">
          <div class="admin-card-header">Existing Movies</div>

          <div class="movie-list">
            <div v-for="movie in movies" :key="movie._id" class="movie-item">
              <div class="movie-info">
                <h6>{{ movie.title }}</h6>
                <small class="text-muted text-light"
                  >{{ movie.year }} • {{ movie.genre }}</small
                >
              </div>

              <div class="movie-actions">
                <button @click="startEdit(movie)" class="btn-edit">Edit</button>
                <button @click="deleteMovie(movie._id)" class="btn-delete">
                  Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { useRouter } from "vue-router";
import api from "../api";
import { useGlobalStore } from "../stores/global";

const genres = ["All", "Action", "Comedy", "Drama", "Romance", "Sci-Fi"];

const router = useRouter();
const globalStore = useGlobalStore();
const user = globalStore.user;
const movies = ref([]);
const movieForm = ref({
  title: "",
  description: "",
  year: "",
  imageUrl: "",
  genre: "Action",
});
const editingMovie = ref(null);
const isSubmitting = ref(false);

const fetchMovies = async () => {
  try {
    const { data } = await api.get("movies/getMovies");
    movies.value = data.movies;
  } catch (error) {
    console.error("Failed to fetch movies:", error);
  }
};

const saveMovie = async () => {
  isSubmitting.value = true;
  try {
    if (editingMovie.value) {
      await api.patch(
        `movies/updateMovie/${editingMovie.value._id}`,
        movieForm.value
      );
      editingMovie.value = null;
    } else {
      await api.post("movies/addMovie", movieForm.value);
    }
    resetForm();
    fetchMovies();
  } catch (error) {
    console.error("Failed to save movie:", error);
  } finally {
    isSubmitting.value = false;
  }
};

const startEdit = (movie) => {
  movieForm.value = { ...movie };
  editingMovie.value = movie;
};

const deleteMovie = async (id) => {
  if (confirm("Are you sure you want to delete this movie?")) {
    try {
      await api.delete(`movies/deleteMovie/${id}`);
      fetchMovies();
    } catch (error) {
      console.error("Failed to delete movie:", error);
    }
  }
};

const resetForm = () => {
  movieForm.value = {
    title: "",
    description: "",
    year: "",
    imageUrl: "",
  };
  editingMovie.value = null;
};

onMounted(() => {
  if (!user.email || !user.isAdmin) {
    router.push("/movies");
  } else {
    fetchMovies();
  }
});
</script>

<style scoped>
/* ---------------- GLOBAL LAYOUT ---------------- */
.admin-container {
  padding: 40px 20px;
  background: #000;
  min-height: 100vh;
  color: #fff;
}

.admin-title {
  text-align: center;
  font-size: 2.5rem;
  font-weight: 700;
  color: #f02424;
  text-shadow: 0 0 10px #f02424;
  margin-bottom: 30px;
}

/* ---------------- CARD STYLING ---------------- */
.admin-card {
  background: #111;
  border: 1px solid #222;
  padding: 20px;
  border-radius: 12px;
  box-shadow: 0 0 12px rgba(255, 0, 0, 0.2);
  transition: 0.3s;
}

.admin-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 0 18px rgba(255, 50, 50, 0.35);
}

.admin-card-header {
  font-size: 1.2rem;
  font-weight: 600;
  color: #f44;
  margin-bottom: 15px;
}

/* ---------------- FORM INPUTS ---------------- */
.form-label {
  margin-bottom: 5px;
  font-weight: 500;
}

.form-input {
  width: 100%;
  padding: 12px;
  background: #1c1c1c;
  border: 1px solid #333;
  color: white;
  border-radius: 8px;
  transition: 0.3s;
}

.form-input:focus {
  border-color: #f02424;
  box-shadow: 0 0 8px #f02424;
}

.textarea {
  resize: none;
}

/* ---------------- BUTTONS ---------------- */
.btn-save {
  background: #e50914;
  color: white;
  padding: 10px 20px;
  border: none;
  border-radius: 8px;
  transition: 0.2s;
}

.btn-save:hover {
  background: #b00610;
  transform: scale(1.05);
}

.btn-cancel {
  background: #666;
  margin-left: 10px;
  padding: 10px 20px;
  border-radius: 8px;
}

.btn-cancel:hover {
  background: #444;
}

/* ---------------- MOVIE LIST ---------------- */
.movie-list {
  max-height: 500px;
  overflow-y: auto;
  padding-right: 5px;
}

.movie-item {
  display: flex;
  justify-content: space-between;
  padding: 12px 10px;
  border-bottom: 1px solid #222;
  transition: 0.2s;
}

.movie-item:hover {
  background: #1a1a1a;
}

/* Buttons inside List */
.btn-edit {
  background: #f5c518;
  padding: 5px 12px;
  border-radius: 6px;
  color: black;
}

.btn-edit:hover {
  background: #d4a60f;
}

.btn-delete {
  background: #d32f2f;
  padding: 5px 12px;
  border-radius: 6px;
  color: white;
}

.btn-delete:hover {
  background: #b71c1c;
}

/* ---------------- RESPONSIVE ---------------- */
@media (max-width: 768px) {
  .admin-title {
    font-size: 2rem;
  }
}

.movie-info small {
  color: #fff !important;
}
</style>
