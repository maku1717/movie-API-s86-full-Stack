<template>
  <div class="login-wrapper d-flex justify-content-center align-items-center">
    <!-- MovieBox Title -->
    <div class="moviebox-title d-flex align-items-center mb-4">
      <i class="fa-solid fa-clapperboard moviebox-icon"></i>
      <span class="moviebox-text">MovieBox</span>
    </div>

    <div class="login-box shadow-lg p-4">
      <h2 class="text-center mb-4 fw-bold text-light">Sign In</h2>

      <form @submit.prevent="handleSubmit">
        <div class="mb-3">
          <label for="email" class="form-label text-light">Email</label>
          <input
            type="email"
            id="email"
            class="form-control custom-input"
            v-model="form.email"
            required
          />
        </div>

        <div class="mb-3">
          <label for="password" class="form-label text-light">Password</label>
          <input
            type="password"
            id="password"
            class="form-control custom-input"
            v-model="form.password"
            required
          />
        </div>

        <button
          type="submit"
          class="btn btn-danger w-100 custom-btn"
          :disabled="isLoading"
        >
          <span
            v-if="isLoading"
            class="spinner-border spinner-border-sm me-2"
          ></span>
          Login
        </button>
      </form>

      <p class="mt-3 text-center text-light">
        Don't have an account?
        <router-link
          to="/register"
          class="text-danger fw-bold text-decoration-none"
          >Register</router-link
        >
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import api from "../api";
import { useGlobalStore } from "../stores/global";
import { Notyf } from "notyf";

const notyf = new Notyf();
const router = useRouter();
const globalStore = useGlobalStore();

const form = ref({
  email: "",
  password: "",
});

const isLoading = ref(false);

const handleSubmit = async () => {
  isLoading.value = true;

  try {
    const { data } = await api.post("users/login", form.value);

    if (data.message === "User logged in successfully") {
      notyf.success("Login Successful");
      localStorage.setItem("token", data.access);

      await globalStore.getUserDetails(data.access);

      router.push({ name: "Movies" });
    }
  } catch (err) {
    if (err.response) {
      notyf.error(err.response.data.message || "Login failed");
    } else if (err.request) {
      notyf.error("No response from server. Check your connection.");
    } else {
      notyf.error("Unexpected error occurred.");
    }
  } finally {
    isLoading.value = false;
  }
};
</script>

<style scoped>
/* Background (same as Register page) */
.login-wrapper {
  height: 100vh;
  background: url("https://cdn.mos.cms.futurecdn.net/26i4-wXnHsjTcC_iF2kH5R.jpg")
      center/cover no-repeat,
    linear-gradient(to bottom, #000, #111);
}

/* Login box (same as Register) */
.login-box {
  width: 380px;
  background: rgba(0, 0, 0, 0.88);
  border-radius: 10px;
  border: 1px solid rgba(255, 0, 0, 0.3);
}

/* Inputs */
.custom-input {
  background: #222;
  border: 1px solid #444;
  color: #fff;
}

.custom-input:focus {
  background: #333;
  border-color: #e50914;
  color: #fff;
  box-shadow: 0 0 8px rgba(229, 9, 20, 0.6);
}

/* Button */
.custom-btn {
  font-weight: bold;
  font-size: 16px;
  padding: 10px;
  border-radius: 6px;
}

/* Text */
label {
  font-size: 14px;
  font-weight: 600;
}

/* Title Styling (same as Register) */
.moviebox-title {
  display: flex;
  align-items: center;
  gap: 10px;
}

.moviebox-icon {
  font-size: 45px;
  color: #e50914;
  filter: drop-shadow(0 0 5px rgba(229, 9, 20, 0.6));
}

.moviebox-text {
  font-size: 40px;
  font-weight: 800;
  letter-spacing: 2px;
  color: #ffffff;
  text-shadow: 0 0 8px rgba(0, 0, 0, 0.7);
  font-family: "Bebas Neue", sans-serif;
}
</style>
