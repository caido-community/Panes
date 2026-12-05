<script setup lang="ts">
import Button from "primevue/button";
import Checkbox from "primevue/checkbox";
import InputNumber from "primevue/inputnumber";
import InputText from "primevue/inputtext";
import Select from "primevue/select";
import SelectButton from "primevue/selectbutton";
import Textarea from "primevue/textarea";
import ToggleSwitch from "primevue/toggleswitch";
import type {
  PaneFormData,
  PaneInput,
  PaneLocation,
  PaneScope,
  TransformationType,
} from "shared";
import { isFoldableLanguage } from "shared";
import { computed } from "vue";

import ScriptEditor from "./ScriptEditor.vue";

const form = defineModel<PaneFormData>({ required: true });

const canFold = computed(
  () => form.value.lineNumbers && isFoldableLanguage(form.value.language),
);

const {
  isCreating,
  canSave,
  inputOptions,
  locationOptions,
  transformationOptions,
  scopeOptions,
  workflowOptions,
  workflowsLoading,
} = defineProps<{
  isCreating: boolean;
  canSave: boolean;
  inputOptions: {
    label: string;
    items: { label: string; value: PaneInput }[];
  }[];
  locationOptions: { label: string; value: PaneLocation }[];
  transformationOptions: { label: string; value: TransformationType }[];
  scopeOptions: { label: string; value: PaneScope }[];
  workflowOptions: { label: string; value: string }[];
  workflowsLoading: boolean;
}>();

const emit = defineEmits<{
  save: [];
  cancel: [];
  delete: [];
  refreshWorkflows: [];
}>();

const updateField = <K extends keyof PaneFormData>(
  key: K,
  value: PaneFormData[K],
) => {
  form.value = { ...form.value, [key]: value };
};

const toggleLocation = (location: PaneLocation) => {
  const locations = [...form.value.locations];
  const index = locations.indexOf(location);
  if (index === -1) {
    locations.push(location);
  } else {
    locations.splice(index, 1);
  }
  updateField("locations", locations);
};

const isLocationSelected = (location: PaneLocation) => {
  return form.value.locations.includes(location);
};

const languageOptions = [
  { label: "HTTP", value: "http" },
  { label: "JSON", value: "json" },
  { label: "JavaScript", value: "javascript" },
  { label: "TypeScript", value: "typescript" },
  { label: "HTML", value: "html" },
  { label: "XML", value: "xml" },
  { label: "CSS", value: "css" },
  { label: "Python", value: "python" },
  { label: "Bash", value: "bash" },
  { label: "SQL", value: "sql" },
  { label: "YAML", value: "yaml" },
  { label: "Markdown", value: "markdown" },
];
</script>

<template>
  <div class="h-full flex flex-col p-4 gap-4 overflow-auto">
    <div class="flex items-center justify-between">
      <h3 class="text-heading font-bold">
        {{ isCreating ? "Create New Pane" : "Edit Pane" }}
      </h3>
      <div class="flex items-center gap-2">
        <label class="text-caption text-fg-default">Enabled</label>
        <ToggleSwitch
          :model-value="form.enabled"
          @update:model-value="updateField('enabled', $event)"
        />
      </div>
    </div>

    <div class="grid grid-cols-2 gap-4">
      <div class="space-y-2">
        <label class="text-caption font-medium">Name *</label>
        <InputText
          :model-value="form.name"
          placeholder="e.g., JQ JSON Viewer"
          class="w-full"
          @update:model-value="updateField('name', $event)"
        />
      </div>

      <div class="space-y-2">
        <label class="text-caption font-medium">Tab Name *</label>
        <InputText
          :model-value="form.tabName"
          placeholder="e.g., JQ"
          class="w-full"
          maxlength="15"
          @update:model-value="updateField('tabName', $event)"
        />
        <p class="text-caption text-fg-subtle">
          Short name shown in view mode tab
        </p>
      </div>
    </div>

    <div class="space-y-2">
      <label class="text-caption font-medium">Description</label>
      <InputText
        :model-value="form.description"
        placeholder="Optional description"
        class="w-full"
        @update:model-value="updateField('description', $event)"
      />
    </div>

    <div class="space-y-2">
      <label class="text-caption font-medium">Scope *</label>
      <SelectButton
        :model-value="form.scope"
        :options="scopeOptions"
        option-label="label"
        option-value="value"
        class="w-full"
        @update:model-value="updateField('scope', $event)"
      />
      <p class="text-caption text-fg-subtle">
        Global panes are available across all projects. Project panes are only
        available in the current project.
      </p>
    </div>

    <div class="space-y-2">
      <label class="text-caption font-medium">Input Source *</label>
      <Select
        :model-value="form.input"
        :options="inputOptions"
        option-label="label"
        option-value="value"
        option-group-label="label"
        option-group-children="items"
        class="w-full"
        placeholder="Select input source"
        @update:model-value="updateField('input', $event)"
      />
    </div>

    <div class="space-y-2">
      <label class="text-caption font-medium">HTTPQL Filter</label>
      <InputText
        :model-value="form.httpql"
        placeholder='e.g., resp.raw.cont:"application/json"'
        class="w-full font-mono text-caption"
        @update:model-value="updateField('httpql', $event)"
      />
      <p class="text-caption text-fg-subtle">
        Only apply this pane when request matches the filter
      </p>
    </div>

    <div class="space-y-2">
      <label class="text-caption font-medium">Locations *</label>
      <div class="flex flex-wrap gap-2">
        <div
          v-for="option in locationOptions"
          :key="option.value"
          class="flex items-center gap-2"
        >
          <Checkbox
            :model-value="isLocationSelected(option.value)"
            binary
            @update:model-value="toggleLocation(option.value)"
          />
          <label
            class="text-caption cursor-pointer"
            @click="toggleLocation(option.value)"
          >
            {{ option.label }}
          </label>
        </div>
      </div>
    </div>

    <div class="space-y-3 border border-line-subtle rounded p-4">
      <label class="text-caption font-medium">Transformation *</label>
      <SelectButton
        :model-value="form.transformationType"
        :options="transformationOptions"
        option-label="label"
        option-value="value"
        class="w-full"
        @update:model-value="updateField('transformationType', $event)"
      />

      <div v-if="form.transformationType === 'command'" class="space-y-3">
        <div class="space-y-2">
          <label class="text-caption">Command *</label>
          <Textarea
            :model-value="form.command"
            placeholder='echo "{{input}}" | jq .'
            class="w-full font-mono text-caption"
            rows="3"
            @update:model-value="updateField('command', $event)"
          />
          <details class="text-caption">
            <summary
              class="text-fg-subtle cursor-pointer hover:text-fg-default mb-1"
            >
              Available variables
            </summary>
            <div class="mt-2 p-2 bg-surface-raised rounded space-y-1">
              <div class="font-mono text-caption">
                <div>
                  <code v-pre class="text-fg-primary">{{ input }}</code
                  >: The extracted input data
                </div>
                <div>
                  <code v-pre class="text-fg-primary">{{ requestId }}</code
                  >: Request ID
                </div>
                <div>
                  <code v-pre class="text-fg-primary">{{ host }}</code
                  >: Request host
                </div>
                <div>
                  <code v-pre class="text-fg-primary">{{ port }}</code
                  >: Request port
                </div>
                <div>
                  <code v-pre class="text-fg-primary">{{ path }}</code
                  >: Request path
                </div>
                <div>
                  <code v-pre class="text-fg-primary">{{ method }}</code
                  >: HTTP method
                </div>
                <div>
                  <code v-pre class="text-fg-primary">{{ url }}</code
                  >: Full request URL
                </div>
                <div>
                  <code v-pre class="text-fg-primary">{{ scheme }}</code
                  >: URL scheme (http/https)
                </div>
                <div>
                  <code v-pre class="text-fg-primary">{{ query }}</code
                  >: Query string
                </div>
                <div>
                  <code v-pre class="text-fg-primary">{{ responseCode }}</code
                  >: Response status code (if available)
                </div>
                <div>
                  <code v-pre class="text-fg-primary">{{ responseLength }}</code
                  >: Response body length (if available)
                </div>
              </div>
            </div>
          </details>
        </div>

        <div class="space-y-2">
          <label class="text-caption">Timeout (seconds)</label>
          <InputNumber
            :model-value="form.timeout"
            :min="1"
            :max="120"
            class="w-32"
            @update:model-value="updateField('timeout', $event ?? 30)"
          />
        </div>

        <div class="grid grid-cols-2 gap-4">
          <div class="space-y-2">
            <label class="text-caption">Shell Path</label>
            <InputText
              :model-value="form.shell"
              placeholder="Leave empty for system default"
              class="w-full font-mono text-caption"
              @update:model-value="updateField('shell', $event)"
            />
          </div>

          <div class="space-y-2">
            <label class="text-caption">Shell Config</label>
            <InputText
              :model-value="form.shellConfig"
              placeholder="e.g., ~/.bashrc or ~/.zshrc"
              class="w-full font-mono text-caption"
              @update:model-value="updateField('shellConfig', $event)"
            />
          </div>
        </div>
        <p class="text-caption text-fg-subtle">
          Shell is auto-detected based on your OS. Defaults: Linux/macOS:
          /bin/bash, macOS: /bin/zsh, Windows: powershell.exe
        </p>
      </div>

      <div v-else-if="form.transformationType === 'script'" class="space-y-3">
        <div class="space-y-2">
          <label class="text-caption">Script *</label>
          <ScriptEditor
            :model-value="form.script"
            @update:model-value="updateField('script', $event)"
          />
          <p class="text-caption text-fg-subtle">
            JavaScript that returns the transformed string (async and
            <code class="text-fg-primary">await</code> are supported). Runs in a
            background Web Worker with network access, so only use scripts you
            trust.
          </p>
          <details class="text-caption">
            <summary
              class="text-fg-subtle cursor-pointer hover:text-fg-default mb-1"
            >
              Available variables
            </summary>
            <div class="mt-2 p-2 bg-surface-raised rounded font-mono space-y-1">
              <div>
                <code class="text-fg-primary">input</code>: the extracted input
                data (string)
              </div>
              <div>
                <code class="text-fg-primary">requestId</code>,
                <code class="text-fg-primary">host</code>,
                <code class="text-fg-primary">port</code>,
                <code class="text-fg-primary">path</code>,
                <code class="text-fg-primary">method</code>,
                <code class="text-fg-primary">url</code>,
                <code class="text-fg-primary">scheme</code>,
                <code class="text-fg-primary">query</code>
              </div>
              <div>
                <code class="text-fg-primary">responseCode</code>,
                <code class="text-fg-primary">responseLength</code> (available
                when there is a response)
              </div>
            </div>
          </details>
        </div>

        <div class="space-y-2">
          <label class="text-caption">Timeout (seconds)</label>
          <InputNumber
            :model-value="form.timeout"
            :min="1"
            :max="120"
            class="w-32"
            @update:model-value="updateField('timeout', $event ?? 30)"
          />
        </div>
      </div>

      <div v-else class="space-y-2">
        <label class="text-caption">Convert Workflow *</label>
        <Select
          :model-value="form.workflowId"
          :options="workflowOptions"
          option-label="label"
          option-value="value"
          class="w-full"
          placeholder="Select a workflow"
          :loading="workflowsLoading"
          :disabled="workflowsLoading"
          @focus="emit('refreshWorkflows')"
          @update:model-value="updateField('workflowId', $event)"
        />
        <p
          v-if="workflowOptions.length === 0 && !workflowsLoading"
          class="text-caption text-fg-warn"
        >
          No Convert workflows found. Create one in Caido first.
        </p>
        <p v-else class="text-caption text-fg-subtle">
          Select a Convert workflow to transform the input
        </p>
      </div>
    </div>

    <div class="space-y-3 border border-line-subtle rounded p-4">
      <div class="flex items-center gap-2">
        <Checkbox
          :model-value="form.codeBlock"
          binary
          @update:model-value="updateField('codeBlock', $event)"
        />
        <label class="text-caption font-medium cursor-pointer"
          >Code Block</label
        >
      </div>
      <p class="text-caption text-fg-subtle">
        Enable syntax highlighting for the output
      </p>

      <div v-if="form.codeBlock" class="space-y-2">
        <label class="text-caption font-medium">Language *</label>
        <Select
          :model-value="form.language"
          :options="languageOptions"
          option-label="label"
          option-value="value"
          class="w-full"
          placeholder="Select language"
          @update:model-value="updateField('language', $event)"
        />
      </div>

      <div v-if="form.codeBlock" class="flex items-center gap-2">
        <Checkbox
          :model-value="form.lineNumbers"
          binary
          @update:model-value="updateField('lineNumbers', $event)"
        />
        <label class="text-caption font-medium cursor-pointer"
          >Line Numbers</label
        >
      </div>

      <div v-if="form.codeBlock" class="flex items-center gap-2">
        <Checkbox
          :model-value="form.codeFolding && canFold"
          binary
          :disabled="!canFold"
          @update:model-value="updateField('codeFolding', $event)"
        />
        <label
          class="text-caption font-medium cursor-pointer"
          :class="{ 'text-fg-muted': !canFold }"
          >Code Folding</label
        >
        <span v-if="!form.lineNumbers" class="text-caption text-fg-subtle"
          >Enable line numbers first</span
        >
        <span
          v-else-if="!isFoldableLanguage(form.language)"
          class="text-caption text-fg-subtle"
          >Not available for this language</span
        >
      </div>

      <div v-if="form.codeBlock" class="flex items-center gap-2">
        <Checkbox
          :model-value="form.highlightWhitespace"
          binary
          @update:model-value="updateField('highlightWhitespace', $event)"
        />
        <label class="text-caption font-medium cursor-pointer"
          >Highlight Whitespace</label
        >
      </div>
    </div>

    <div class="flex-1" />

    <div
      class="flex items-center justify-between pt-4 border-t border-line-subtle"
    >
      <div class="flex items-center gap-4">
        <Button
          v-if="!isCreating"
          label="Delete"
          icon="fas fa-trash"
          severity="danger"
          outlined
          size="small"
          @click="emit('delete')"
        />
        <div class="flex items-center gap-2">
          <span class="text-caption text-fg-subtle">Dev Mode</span>
          <ToggleSwitch
            :model-value="form.devMode"
            @update:model-value="updateField('devMode', $event)"
          />
        </div>
      </div>

      <div class="flex gap-2">
        <Button
          label="Cancel"
          severity="contrast"
          outlined
          size="small"
          @click="emit('cancel')"
        />
        <Button
          :label="isCreating ? 'Create' : 'Save'"
          icon="fas fa-save"
          severity="success"
          size="small"
          :disabled="!canSave"
          @click="emit('save')"
        />
      </div>
    </div>
  </div>
</template>
