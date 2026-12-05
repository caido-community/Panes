<script setup lang="ts">
import Button from "primevue/button";
import IconField from "primevue/iconfield";
import InputIcon from "primevue/inputicon";
import InputText from "primevue/inputtext";
import type { Pane } from "shared";
import { computed, ref } from "vue";

const { panes, selectedId, isCreating } = defineProps<{
  panes: Pane[];
  selectedId: string | undefined;
  isCreating: boolean;
}>();

const emit = defineEmits<{
  select: [id: string];
  create: [];
}>();

const search = ref("");

const filteredPanes = computed(() => {
  if (search.value.trim() === "") return panes;
  const query = search.value.toLowerCase();
  return panes.filter(
    (p) =>
      p.name.toLowerCase().includes(query) ||
      p.tabName.toLowerCase().includes(query),
  );
});

const isSelected = (id: string) => selectedId === id && !isCreating;
</script>

<template>
  <div class="h-full flex flex-col gap-3 p-3">
    <Button
      label="New Pane"
      icon="fas fa-plus"
      severity="success"
      size="small"
      class="w-full"
      @click="emit('create')"
    />

    <IconField>
      <InputIcon class="fas fa-magnifying-glass" />
      <InputText
        v-model="search"
        placeholder="Search..."
        class="w-full"
        size="small"
      />
    </IconField>

    <div class="flex-1 overflow-auto space-y-1">
      <div
        v-if="isCreating"
        class="p-2 rounded text-caption bg-surface-primary border border-line-primary text-fg-strong font-medium"
      >
        <i class="fas fa-plus mr-2" />
        New Pane
      </div>

      <div
        v-for="pane in filteredPanes"
        :key="pane.id"
        class="p-2 rounded text-caption cursor-pointer transition-colors"
        :class="
          isSelected(pane.id)
            ? 'bg-fill-neutral text-fg-strong font-medium'
            : 'text-fg-default hover:bg-surface-hover hover:text-fg-strong'
        "
        @click="emit('select', pane.id)"
      >
        <div class="flex items-center gap-2">
          <span
            class="inline-block size-2 shrink-0 rounded-full"
            :class="pane.enabled ? 'bg-fill-success' : 'bg-fill-neutral'"
          />
          <span class="truncate">{{ pane.name }}</span>
        </div>
        <div class="text-caption text-fg-subtle ml-4 truncate">
          {{ pane.tabName }}
        </div>
      </div>

      <div
        v-if="filteredPanes.length === 0 && !isCreating"
        class="text-center text-fg-subtle text-caption py-4"
      >
        No panes found
      </div>
    </div>
  </div>
</template>
