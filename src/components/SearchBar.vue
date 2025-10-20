<template>
  <div class="input-group">
    <input
      class="form-control"
      placeholder="Buscar producto por nombre..."
      v-model="query"
      @input="onInput"
      aria-label="Buscar"
    />
    <button class="btn btn-outline-secondary" type="button" @click="clear">
      <i class="bi bi-x-lg"></i>
    </button>
  </div>
</template>

<script>
export default {
  name: "SearchBar",
  data() {
    return { query: this.$store.getters.searchTerm || "" };
  },
  methods: {
    onInput() {
      this.$store.dispatch("setSearchTerm", this.query);
    },
    clear() {
      this.query = "";
      this.$store.dispatch("setSearchTerm", "");
    },
  },
};
</script>
