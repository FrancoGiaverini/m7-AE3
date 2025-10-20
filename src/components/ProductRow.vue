<template>
  <tr>
    <td>{{ product.codigo }}</td>
    <td>{{ product.nombre }}</td>
    <td>{{ product.stock }}</td>
    <td>{{ product.precio }}</td>
    <td>
      <button class="btn btn-success btn-sm" @click="buyProduct">
        Comprar
      </button>
    </td>
  </tr>
</template>

<script>
import { mapActions } from "vuex";

export default {
  props: ["product"],
  methods: {
    ...mapActions(["addToCart"]),
    buyProduct() {
      if (this.product.stock > 0) {
        this.addToCart({ product: this.product, quantity: 1 });
      } else {
        alert("Producto sin stock");
      }
    },
  },
};
</script>
