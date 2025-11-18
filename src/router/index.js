import { createRouter, createWebHistory } from "vue-router";

// Sesuaikan lokasi file komponen kamu
import Home from "../components/home.vue";
import StokBahanAjar from "../components/StokBahanAjar.vue";
import tracking from "../components/tracking.vue";

const routes = [
  { path: "/", name: "home", component: Home },
  { path: "/stok", name: "stok", component: StokBahanAjar },
  { path: "/tracking", name: "tracking", component: tracking },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
