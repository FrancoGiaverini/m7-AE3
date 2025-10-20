<template>
  <div class="hero-section text-center py-5 bg-light shadow-sm rounded">
    <h1 class="display-4 fw-bold">¡Bienvenido a TechnoChile!</h1>
    <p class="lead mb-4">Tu tienda de tecnología con los mejores productos.</p>
    <router-link to="/products" class="btn btn-primary btn-lg">
      Ir a Productos
    </router-link>
  </div>
</template>

<style scoped>
.hero-section {
  margin-top: 2rem;
  background: linear-gradient(135deg, #ffffff, #e0f7fa);
}
.btn-primary {
  background-color: #007bff;
  border: none;
}
.btn-primary:hover {
  background-color: #0056b3;
}
</style>
