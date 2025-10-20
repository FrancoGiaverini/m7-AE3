<template>
  <div class="products-view container py-4">
    <h1 class="mb-4 text-center text-primary">Productos</h1>

    <div class="mb-4">
      <StatsPanel />
    </div>

    <div class="products-list">
      <ProductsList />
    </div>
  </div>
</template>

<script>
import StatsPanel from "@/components/StatsPanel.vue";
import ProductsList from "@/components/ProductsList.vue";

export default {
  name: "ProductsView",
  components: { StatsPanel, ProductsList },
};
</script>

<style scoped>
.products-view {
  background-color: #f8f9fa;
  min-height: 100vh;
}

.products-view h1 {
  font-size: 2.2rem;
  font-weight: 700;
}

.products-view .mb-4 {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
}

.products-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 1.5rem;
}
</style>
