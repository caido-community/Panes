<script setup lang="ts">
const { icon = "fas fa-inbox", message = "" } = defineProps<{
  title: string;
  icon?: string;
  message?: string;
}>();
</script>

<template>
  <div class="flex items-center justify-center h-full text-fg-subtle">
    <div class="text-center">
      <i :class="[icon, 'icon-message mb-4']" />
      <p class="text-heading">{{ title }}</p>
      <p v-if="message" class="text-caption mt-2">{{ message }}</p>
    </div>
  </div>
</template>
