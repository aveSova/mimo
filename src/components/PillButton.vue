<script setup>
/**
 * Пилюльная кнопка (ТЗ 4.7 «Arm home», ТЗ 4.8 «All off»).
 * - size 'md' (ТЗ 4.7): высота 44px, padding 0 20px, радиус 22px,
 *   белая, выпуклая тень, иконка питания 18px + текст 14px/600.
 * - size 'sm' (ТЗ 4.8 «All off»): пилюля 96×40px, текст 13px/600.
 * - Pressed: вдавлена (внутренняя тень) — ТЗ 4.
 * - Disabled: серая, opacity 0.4 — ТЗ 4.
 */
import AppIcon from './AppIcon.vue'

const props = defineProps({
  /** Текст кнопки (дословно из ТЗ: «Arm home», «All off») */
  label: { type: String, required: true },
  /** Имя иконки из AppIcon (ТЗ 4.7/4.8 — иконка питания) */
  iconName: { type: String, default: 'power' },
  /** 'md' — ТЗ 4.7 (44px), 'sm' — ТЗ 4.8 (96×40px) */
  size: { type: String, default: 'md', validator: (v) => ['md', 'sm'].includes(v) },
  disabled: { type: Boolean, default: false },
})

const emit = defineEmits(['click'])
</script>

<template>
  <button
    type="button"
    class="pill-button"
    :class="[`pill-button--${props.size}`]"
    :disabled="props.disabled"
    @click="emit('click', $event)"
  >
    <AppIcon v-if="props.iconName" :name="props.iconName" :size="props.size === 'md' ? 18 : 16" />
    <span class="pill-button__label">{{ props.label }}</span>
  </button>
</template>

<style scoped>
.pill-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  border: none;
  background: var(--haven-surface); /* ТЗ 4.7: белая */
  color: var(--haven-text);
  font-family: inherit;
  cursor: pointer;
  white-space: nowrap;
  box-shadow:
    var(--shadow-raised),
    var(--shadow-highlight); /* ТЗ 4.7: выпуклая тень */
  transition:
    box-shadow var(--duration) var(--ease),
    opacity var(--duration) var(--ease);
}

/* ТЗ 4: hover — слегка приподнята + цветовой намёк */
.pill-button:hover {
  color: var(--haven-blue);
}

/* ТЗ 4: pressed — вдавлена */
.pill-button:active {
  box-shadow: var(--shadow-pressed);
}

/* ТЗ 4.7: высота 44px, padding 0 20px, радиус 22px, текст 14px/600 */
.pill-button--md {
  height: 44px;
  padding: 0 20px;
  border-radius: 22px;
  font-size: 14px;
  font-weight: 600;
}

/* ТЗ 4.8: пилюля 96×40px, текст 13px/600 */
.pill-button--sm {
  height: 40px;
  min-width: 96px;
  padding: 0 16px;
  border-radius: 20px;
  font-size: 13px;
  font-weight: 600;
}

/* ТЗ 4: disabled — серая, opacity 0.4, не реагирует */
.pill-button:disabled {
  color: var(--haven-gray);
  opacity: 0.4;
  cursor: default;
}

.pill-button:focus-visible {
  outline: 2px solid var(--haven-blue);
  outline-offset: 2px;
}
</style>
