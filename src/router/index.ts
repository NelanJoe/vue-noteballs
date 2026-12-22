import { createRouter, createWebHistory } from "vue-router";

const routes = [
  {
    path: "/",
    name: "notes",
    component: () => import("../views/ViewNotes.vue"),
    meta: { requiresAuth: true },
  },
  {
    path: "/editNote/:id",
    name: "editNote",
    component: () => import("../views/ViewEditNote.vue"),
    meta: { requiresAuth: true },
  },
  {
    path: "/stats",
    name: "stats",
    component: () => import("../views/ViewStats.vue"),
    meta: { requiresAuth: true },
  },
  {
    path: "/auth",
    name: "auth",
    component: () => import("../views/ViewAuth.vue"),
  },
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
});

router.beforeEach(async (to) => {
  if (!to.meta.requiresAuth) {
    return true;
  }

  const { useAuthStore } = await import("../stores/auth");
  const authStore = useAuthStore();

  if (!authStore.user) {
    return { name: "auth" };
  }

  return true;
});

export default router;
