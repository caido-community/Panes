<script setup lang="ts">
import type { API, ResponseFull } from "@caido/sdk-frontend";
import ProgressSpinner from "primevue/progressspinner";
import { computed } from "vue";

import CodeMirrorView from "./CodeMirrorView.vue";
import { useViewMode } from "./useViewMode";

import { usePanesStore } from "@/stores/panes";
import type { FrontendSDK } from "@/types";

const {
  paneId = undefined,
  sdk,
  response,
} = defineProps<{
  paneId?: string;
  sdk: API;
  response: ResponseFull;
}>();

const store = usePanesStore();
const { state } = useViewMode({
  paneId: () => paneId,
  sdk: () => sdk as unknown as FrontendSDK,
  response: () => response,
});

const pane = computed(() => {
  if (paneId === undefined) return undefined;
  return store.getPaneById(paneId);
});
</script>

<template>
  <div class="h-full w-full flex flex-col bg-surface-raised text-fg-strong">
    <div
      v-if="state.type === 'Loading'"
      class="h-full flex items-center justify-center"
    >
      <ProgressSpinner class="w-10 h-10" stroke-width="4" />
    </div>

    <div
      v-else-if="state.type === 'Failed'"
      class="h-full flex flex-col items-center justify-center p-4 text-center"
    >
      <i class="fas fa-exclamation-triangle icon-message text-fg-warn mb-3" />
      <p class="text-fg-default text-caption max-w-md">{{ state.error }}</p>
    </div>

    <div v-else-if="state.type === 'Success'" class="h-full w-full">
      <CodeMirrorView
        :content="state.output"
        :language="
          pane?.codeBlock === true && pane.language ? pane.language : 'text'
        "
        :line-numbers="pane?.lineNumbers === true"
        :code-folding="pane?.codeFolding === true"
        :highlight-whitespace="pane?.highlightWhitespace === true"
      />
    </div>
  </div>
</template>
