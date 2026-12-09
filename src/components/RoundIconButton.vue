<script setup>
/**
 * Круглая кнопка-иконка «+» (ТЗ 4.8 «Round icon button «+»»):
 * - круг 40px, иконка «+» 16px/#9CA3AF, выпуклая неоморфная тень;
 * - pressed — вдавлена, disabled — opacity 0.4, не реагирует (ТЗ 4).
 * Поведение при клике ТЗ не определяет — контрол реализует только состояния.
 */
import AppIcon from './AppIcon.vue'

const props = defineProps({
  /** Имя иконки из AppIcon */
  iconName: { type: String, default: 'plus' },
  /** Доступное имя для screen readers */
  label: { type: String, default: 'Add' },
  disabled: { type: Boolean, default: false },
})

const emit = defineEmits(['click'])
</script>

<template>
  <button
    type="button"
    class="icon-button"
    :aria-label="props.label"
    :disabled="props.disabled"
    @click="emit('click', $event)"
  >
    <AppIcon :name="props.iconName" :size="16" />
  </button>
</template>

<style scoped>
.icon-button {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px; /* ТЗ 4.8: круг 40px */
  height: 40px;
  border: none;
  border-radius: 50%;
  background: var(--haven-surface);
  color: var(--haven-text-muted); /* ТЗ 4.8: иконка #9CA3AF */
  cursor: pointer;
  box-shadow:
    var(--shadow-raised),
    var(--shadow-highlight); /* ТЗ 4.8: выпуклый */
  transition:
    box-shadow var(--duration) var(--ease),
    color var(--duration) var(--ease),
    opacity var(--duration) var(--ease);
}

/* ТЗ 4: hover — только цветовой намёк, без выпирания */
.icon-button:hover {
  color: var(--haven-text);
}

/* ТЗ 4.8: pressed — вдавлена */
.icon-button:active {
  box-shadow: var(--shadow-pressed);
}

/* ТЗ 4: disabled — opacity 0.4, не реагирует */
.icon-button:disabled {
  opacity: 0.4;
  cursor: default;
}

.icon-button:focus-visible {
  outline: 2px solid var(--haven-blue);
  outline-offset: 2px;
}
</style>
