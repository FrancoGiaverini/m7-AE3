<template>
  <div class="row mb-3">
    <div class="col-md-6 mb-2">
      <div class="card p-3 h-100">
        <small class="text-muted">Productos registrados</small>
        <h3 class="mt-2">{{ productsCount }}</h3>
      </div>
    </div>
    <div class="col-md-6 mb-2">
      <div class="card p-3 h-100">
        <small class="text-muted">Stock total</small>
        <h3 class="mt-2">{{ totalStock }}</h3>
      </div>
    </div>
  </div>
</template>

<script>
import { mapGetters } from "vuex";
export default {
  computed: {
    ...mapGetters(["productsCount", "totalStock"]),
  },
};
</script>
