<template>
  <footer class="footer mt-auto py-3 bg-dark text-light fixed-bottom">
    <div class="container">
      <div class="row">
        <div class="col-md-6 text-center text-md-start">
          <p>&copy; 2025 MovieApp. All rights reserved.</p>
        </div>
        <div class="col-md-6 text-center text-md-end">
          <a href="#" class="text-light me-3 animate-icon" @click.prevent
            ><i class="bi bi-facebook"></i
          ></a>
          <a href="#" class="text-light me-3 animate-icon" @click.prevent
            ><i class="bi bi-twitter"></i
          ></a>
          <a href="#" class="text-light me-3 animate-icon" @click.prevent
            ><i class="bi bi-instagram"></i
          ></a>
          <button class="btn btn-outline-light ms-3" @click="toggleTheme">
            <i :class="themeIcon"></i>
          </button>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { ref, onMounted, watch } from "vue";

const theme = ref(localStorage.getItem("theme") || "light");

const themeIcon = ref(
  theme.value === "dark" ? "bi bi-moon-fill" : "bi bi-sun-fill"
);

const toggleTheme = () => {
  theme.value = theme.value === "dark" ? "light" : "dark";
  localStorage.setItem("theme", theme.value);
  document.body.className = theme.value === "dark" ? "bg-dark text-light" : "";
  themeIcon.value =
    theme.value === "dark" ? "bi bi-moon-fill" : "bi bi-sun-fill";
};

onMounted(() => {
  document.body.className = theme.value === "dark" ? "bg-dark text-light" : "";
});
</script>

<style scoped>
.footer {
  bottom: 0;
  width: 100%;
  z-index: 1030;
}

.animate-icon:hover {
  animation: bounce 0.5s ease;
}

@keyframes bounce {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-5px);
  }
}
</style>
