import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "bootstrap-icons/font/bootstrap-icons.css";
import "notyf/notyf.min.css";
import "./assets/main.css";

import { createApp } from "vue";

import { createPinia } from "pinia";
import App from "./App.vue";

import { createRouter, createWebHistory } from "vue-router";
import HomePage from "./views/HomePage.vue";
import RegisterPage from "./views/RegisterPage.vue";
import LoginPage from "./views/LoginPage.vue";
import MovieListPage from "./views/MovieListPage.vue";
import MovieDetailPage from "./views/MovieDetailPage.vue";
import AdminPage from "./views/AdminPage.vue";
import { useGlobalStore } from "./stores/global";

const requireAuth = (to, from) => {
  const globalStore = useGlobalStore();
  if (!globalStore.user.email) {
    return "/login";
  }
};

const requireAdmin = (to, from) => {
  const globalStore = useGlobalStore();
  if (!globalStore.user.isAdmin) {
    return "/movies";
  }
};

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: "/",
      redirect: "/home",
    },
    {
      path: "/home",
      name: "Home",
      component: HomePage,
    },
    {
      path: "/register",
      name: "Register",
      component: RegisterPage,
    },
    {
      path: "/login",
      name: "Login",
      component: LoginPage,
    },
    {
      path: "/movies",
      name: "Movies",
      component: MovieListPage,
      beforeEnter: requireAuth,
    },
    {
      path: "/movies/:id",
      name: "MovieDetail",
      component: MovieDetailPage,
      beforeEnter: requireAuth,
    },
    {
      path: "/movie",
      name: "Admin",
      component: AdminPage,
      beforeEnter: [requireAuth, requireAdmin],
    },
  ],
});

const app = createApp(App);
app.use(createPinia());
app.use(router);
app.mount("#app");
