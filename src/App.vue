<script setup lang="ts">
import { onMounted } from "vue";
import { RouterView } from "vue-router";

onMounted(async () => {
  const { useAuthStore } = await import("./stores/auth");
  useAuthStore().init();
});
</script>

<template>
    <RouterView />
</template>

<style>
@import url("bulma/css/bulma.min.css");
</style>
