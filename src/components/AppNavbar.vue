<template>
  <nav class="navbar navbar-expand-lg navbar-light bg-light shadow-sm">
    <div class="container">
      <!-- Logo / Nombre de la tienda -->
      <router-link class="navbar-brand fw-bold" to="/">TechnoChile</router-link>

      <!-- Botón hamburguesa para responsive -->
      <button
        class="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#mainNav"
        aria-controls="mainNav"
        aria-expanded="false"
        aria-label="Toggle navigation"
      >
        <span class="navbar-toggler-icon"></span>
      </button>

      <!-- Menú colapsable -->
      <div class="collapse navbar-collapse" id="mainNav">
        <!-- Links del menú -->
        <ul class="navbar-nav me-auto mb-2 mb-lg-0">
          <li class="nav-item">
            <router-link class="nav-link" to="/">Home</router-link>
          </li>
          <li class="nav-item">
            <router-link class="nav-link" to="/products">Products</router-link>
          </li>
          <li class="nav-item">
            <router-link class="nav-link" to="/about">About</router-link>
          </li>
        </ul>

        <!-- Buscador -->
        <div class="d-flex">
          <SearchBar />
        </div>
      </div>
    </div>
  </nav>
</template>

<script>
import SearchBar from "./SearchBar.vue";

export default {
  name: "AppNavbar",
  components: { SearchBar },
};
</script>

<style scoped>
.navbar {
  margin-bottom: 1rem;
}
</style>
