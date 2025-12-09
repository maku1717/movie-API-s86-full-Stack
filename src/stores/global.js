import { defineStore } from "pinia";
import { reactive } from "vue";
import api from "../api";

export const useGlobalStore = defineStore("global", () => {
  const token = localStorage.getItem("token");

  let decodedToken = null;
  try {
    decodedToken = token ? JSON.parse(atob(token.split(".")[1])) : null;
  } catch (err) {
    console.error("Invalid token format:", err);
  }

  const user = reactive({
    token,
    email: decodedToken ? decodedToken.email : null,
    isAdmin: decodedToken ? Boolean(decodedToken.isAdmin) : null,
    isLoading: false,
  });

  async function getUserDetails(token) {
    if (!token) {
      Object.assign(user, {
        token: null,
        email: null,
        isAdmin: null,
        isLoading: false,
      });
      return;
    }

    user.isLoading = true;

    try {
      const { data } = await api.get("/users/details", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      Object.assign(user, {
        token,
        email: data.user.email,
        isAdmin: data.user.isAdmin,
        isLoading: false,
      });
    } catch (err) {
      console.error("Failed to fetch user details:", err);
      user.isLoading = false;
    }
  }

  return {
    user,
    getUserDetails,
  };
});

// correct prompt from this code
// “Write a Pinia store using defineStore in setup syntax that automatically reads a JWT token from localStorage, decodes it, stores user details in a reactive object, and has a getUserDetails() function that fetches user profile using Axios. The code must match this exact structure:
// useGlobalStore defineStore
// reactive user object with: token, email, isAdmin, firstName, lastName, mobileNo, isLoading
// Decode JWT using JSON.parse(atob(token.split('.')[1]))
// getUserDetails(token) resets user when no token
// getUserDetails(token) uses api.get('users/details', { headers: Authorization: Bearer token })
// On success, update user with email, isAdmin, firstName, lastName, mobileNo
// On error, console.error and disable isLoading
