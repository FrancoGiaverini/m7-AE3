<template>
  <div class="products-list-wrapper">
    <table class="table table-hover bg-white shadow-sm rounded">
      <thead class="table-primary">
        <tr>
          <th>Código</th>
          <th>Nombre</th>
          <th>Stock</th>
          <th>Precio</th>
        </tr>
      </thead>
      <tbody>
        <ProductRow
          v-for="p in filteredProducts"
          :key="p.codigo"
          :product="p"
        />
        <tr v-if="filteredProducts.length === 0">
          <td colspan="4" class="text-center py-3">
            No hay productos que coincidan
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script>
import { mapGetters } from "vuex";
import ProductRow from "./ProductRow.vue";

export default {
  name: "ProductsList",
  components: { ProductRow },
  computed: {
    ...mapGetters(["filteredProducts"]),
  },
};
</script>

<style scoped>
.products-list-wrapper {
  margin-top: 1rem;
}

.table {
  border-radius: 0.5rem;
  overflow: hidden;
}

.table-hover tbody tr:hover {
  background-color: #e9f5ff;
  cursor: pointer;
}

.table thead.table-primary th {
  color: #fff;
  font-weight: 600;
  text-align: center;
}

.table td {
  text-align: center;
}
</style>
