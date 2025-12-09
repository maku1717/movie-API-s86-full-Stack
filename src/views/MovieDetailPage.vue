<template>
  <div v-if="movie" class="movie-detail-wrapper">
    <!-- MovieBox Header -->
    <div class="moviebox-header d-flex align-items-center mb-5">
      <i class="fa-solid fa-clapperboard moviebox-icon"></i>
      <span class="moviebox-text">MovieBox</span>
    </div>

    <div class="container">
      <div class="row g-4">
        <!-- Poster + Trailer -->
        <div class="col-lg-4 col-md-12 poster-section">
          <div class="poster-wrapper">
            <img
              :src="movie.imageUrl || '/vite.svg'"
              alt="Movie Poster"
              class="movie-poster"
            />

            <!-- Overlay Buttons -->
            <div
              class="poster-overlay d-flex flex-column justify-content-center align-items-center"
            >
              <button class="btn-watch mb-2">
                <i class="fa-solid fa-play me-2"></i> Watch Trailer
              </button>
              <button class="btn-watchlist mb-2">
                <i class="fa-solid fa-bookmark me-2"></i> Watchlist
              </button>
              <button class="btn-fav">
                <i class="fa-solid fa-heart me-2"></i> Favorite
              </button>
            </div>
          </div>

          <!-- Movie Rating -->
          <div class="mt-3 rating-stars text-center">
            <i
              v-for="star in 5"
              :key="star"
              class="fa-solid"
              :class="star <= movie.rating ? 'fa-star' : 'fa-star-half-stroke'"
            ></i>
            <span class="ms-2">{{ movie.rating }}/5</span>
          </div>
        </div>

        <!-- Movie Details + Comments -->
        <div class="col-lg-8 col-md-12">
          <h1 class="movie-title">{{ movie.title }}</h1>
          <p class="movie-subtitle">Released: {{ movie.year }}</p>
          <p class="movie-description">{{ movie.description }}</p>

          <!-- Add Comment -->
          <div class="mt-4 comment-section">
            <h3>Add a Comment</h3>
            <form @submit.prevent="addComment">
              <textarea
                v-model="newComment"
                placeholder="Write your comment..."
                class="form-control comment-input mb-2"
                rows="3"
                required
              ></textarea>
              <button class="btn btn-post" :disabled="commentLoading">
                <span
                  v-if="commentLoading"
                  class="spinner-border spinner-border-sm me-2"
                ></span>
                Post Comment
              </button>
            </form>
          </div>

          <!-- Comments List -->
          <div class="mt-4">
            <h3>Comments</h3>
            <div v-if="comments.length === 0" class="text-muted">
              No comments yet.
            </div>
            <div
              v-for="comment in comments"
              :key="comment._id"
              class="comment-card mb-3"
            >
              <div class="comment-header">
                <strong>{{ comment.username || "Anonymous" }}</strong>
                <span class="text-muted">{{ formatDate(comment.date) }}</span>
              </div>
              <p class="comment-text">{{ comment.comment }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- Loading State -->
  <div v-else class="text-center mt-5 text-white">
    <div class="spinner-border text-warning"></div>
    <p>Loading movie...</p>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import api from "../api";
import { useGlobalStore } from "../stores/global";

const route = useRoute();
const router = useRouter();
const globalStore = useGlobalStore();

const movie = ref(null);
const comments = ref([]);
const newComment = ref("");
const commentLoading = ref(false);
const user = globalStore.user;

const fetchMovie = async () => {
  try {
    const { data } = await api.get(`movies/getMovie/${route.params.id}`);
    movie.value = data;
    fetchComments();
  } catch (error) {
    console.error("Failed to fetch movie:", error);
    router.push("/movies");
  }
};

const fetchComments = async () => {
  try {
    const { data } = await api.get(`movies/getComments/${route.params.id}`);
    comments.value = data.comments;
  } catch (error) {
    console.error("Failed to fetch comments:", error);
  }
};

const addComment = async () => {
  commentLoading.value = true;
  try {
    await api.patch(`movies/addComment/${route.params.id}`, {
      comment: newComment.value,
    });
    newComment.value = "";
    fetchComments();
  } catch (error) {
    console.error("Failed to add comment:", error);
  } finally {
    commentLoading.value = false;
  }
};

const formatDate = (dateString) => new Date(dateString).toLocaleDateString();

onMounted(() => {
  if (!user.email) router.push("/login");
  else fetchMovie();
});
</script>

<style scoped>
/* Background & overall */

.movie-detail-wrapper {
  background-color: #000000;
  color: white;
  min-height: 100vh;
  padding-bottom: 50px;
}

/* MovieBox Branding */
.moviebox-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 30px;
}

.moviebox-icon {
  font-size: 42px;
  color: #ffcc00;
}

.moviebox-text {
  font-size: 32px;
  font-weight: bold;
  color: #ffcc00;
}

/* Poster */
.poster-wrapper {
  position: relative;
  border-radius: 12px;
  overflow: hidden;
}

.movie-poster {
  width: 100%;
  border-radius: 12px;
  transition: transform 0.3s ease, filter 0.3s ease, box-shadow 0.3s ease;
  box-shadow: 0 0 20px rgba(255, 204, 0, 0.4);
}

.poster-wrapper:hover .movie-poster {
  transform: scale(1.08) rotate(-1deg);
  filter: brightness(0.85);
  box-shadow: 0 0 40px rgba(255, 204, 0, 0.6);
}

/* Overlay Buttons */
.poster-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 8px;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.poster-wrapper:hover .poster-overlay {
  opacity: 1;
}

.btn-watch,
.btn-watchlist,
.btn-fav {
  background-color: #ffcc00;
  color: black;
  font-weight: bold;
  border: none;
  border-radius: 25px;
  padding: 8px 16px;
  font-size: 14px;
  cursor: pointer;
}

.btn-watch:hover,
.btn-watchlist:hover,
.btn-fav:hover {
  background-color: #e6b800;
}

/* Movie Details */
.movie-title {
  font-size: 40px;
  font-weight: bold;
  margin-bottom: 10px;
}

.movie-subtitle {
  font-size: 18px;
  color: #b5b5b5;
  margin-bottom: 15px;
}

.movie-description {
  font-size: 16px;
  line-height: 1.6;
}

/* Rating Stars */
.rating-stars i {
  color: #ffcc00;
  font-size: 20px;
  margin-right: 3px;
}

/* Comments */
.comment-section {
  margin-top: 30px;
}

.comment-input {
  background-color: #1b1b1b;
  border: 1px solid #333;
  color: white;
  border-radius: 8px;
  resize: none;
}

.comment-input:focus {
  background-color: #242424;
  color: white;
}

.btn-post {
  background-color: #ffcc00;
  color: black;
  font-weight: bold;
  border: none;
}

.btn-post:hover {
  background-color: #e6b800;
}

.comment-card {
  background-color: #1f1f1f;
  border-radius: 10px;
  padding: 15px;
  border: 1px solid #333;
}

.comment-header {
  display: flex;
  justify-content: space-between;
  margin-bottom: 8px;
  font-size: 14px;
}

.comment-text {
  font-size: 15px;
  line-height: 1.4;
}

/* Responsive */
@media (max-width: 992px) {
  .movie-title {
    font-size: 32px;
  }

  .btn-watch,
  .btn-watchlist,
  .btn-fav {
    font-size: 12px;
    padding: 6px 12px;
  }
}
.comment-input::-webkit-input-placeholder {
  color: white;
}
</style>
