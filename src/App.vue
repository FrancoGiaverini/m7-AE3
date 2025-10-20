<template>
  <div id="app">
    <AppNavbar />
    <div class="container mt-4">
      <router-view />
    </div>
  </div>
</template>

<script>
import AppNavbar from "./components/AppNavbar.vue";

export default {
  name: "App",
  components: {
    AppNavbar,
  },
};
</script>

<style>
body {
  background: #f8f9fa;
}
</style>
