// src/store/index.js
import { createStore } from "vuex";

export default createStore({
  state: {
    products: [
      {
        codigo: "0001",
        nombre: "Audifonos",
        stock: 100,
        precio: 30000,
        color: "blue",
        destacado: true,
      },
      {
        codigo: "0002",
        nombre: "Televisor",
        stock: 500,
        precio: 100000,
        color: "red",
        destacado: false,
      },
      {
        codigo: "0003",
        nombre: "Telefono",
        stock: 200,
        precio: 20000,
        color: "red",
        destacado: false,
      },
      {
        codigo: "0004",
        nombre: "Reloj",
        stock: 300,
        precio: 40000,
        color: "red",
        destacado: true,
      },
    ],
    searchTerm: "",
  },
  getters: {
    productsCount(state) {
      return state.products.length;
    },
    totalStock(state) {
      return state.products.reduce((sum, p) => sum + (Number(p.stock) || 0), 0);
    },
    filteredProducts(state) {
      const term = state.searchTerm.trim().toLowerCase();
      if (!term) return state.products;
      return state.products.filter((p) =>
        p.nombre.toLowerCase().includes(term)
      );
    },
    searchTerm(state) {
      return state.searchTerm;
    },
  },
  mutations: {
    SET_SEARCH_TERM(state, term) {
      state.searchTerm = term;
    },
    ADD_PRODUCT(state, product) {
      state.products.push(product);
    },
    UPDATE_STOCK(state, { codigo, stock }) {
      const p = state.products.find((x) => x.codigo === codigo);
      if (p) p.stock = stock;
    },
    REMOVE_PRODUCT(state, codigo) {
      state.products = state.products.filter((p) => p.codigo !== codigo);
    },
  },
  actions: {
    setSearchTerm({ commit }, term) {
      commit("SET_SEARCH_TERM", term);
    },
    addProduct({ commit }, product) {
      commit("ADD_PRODUCT", product);
    },
  },
});
