<script setup>
/**
 * Горизонтальный слайдер (ТЗ 4.8 «Horizontal slider»):
 * - трек высотой 4px, рифлёная ручка как в 4.4 (таблетка с тремя рёбрами);
 * - по ТЗ не используется внутри карточек — входит в набор контролов;
 * - drag, ←/→ — ±5%, шаг 5%, disabled — opacity 0.4 (ТЗ 4, 5).
 * Позиции — атрибуты SVG, inline-стилей нет (ТЗ 9).
 */
import { ref } from 'vue'

const props = defineProps({
  /** Значение 0–100 (v-model) */
  modelValue: { type: Number, default: 50 },
  step: { type: Number, default: 5 },
  ariaLabel: { type: String, default: 'Slider' },
  disabled: { type: Boolean, default: false },
})

const emit = defineEmits(['update:modelValue'])

const TRACK_START = 14
const TRACK_END = 146
const TRACK_SPAN = TRACK_END - TRACK_START
const VIEW_WIDTH = 160

const dragging = ref(false)

function xFor(value) {
  return TRACK_START + (value / 100) * TRACK_SPAN
}

function snap(value) {
  return Math.min(100, Math.max(0, Math.round(value / props.step) * props.step))
}

/** Указатель → значение по оси X трека */
function valueFromPointer(event) {
  const rect = event.currentTarget.getBoundingClientRect()
  const x = ((event.clientX - rect.left) / rect.width) * VIEW_WIDTH
  const clamped = Math.min(TRACK_END, Math.max(TRACK_START, x))
  return snap(((clamped - TRACK_START) / TRACK_SPAN) * 100)
}

function onPointerDown(event) {
  if (props.disabled) return
  dragging.value = true
  event.currentTarget.setPointerCapture(event.pointerId)
  emit('update:modelValue', valueFromPointer(event))
}

function onPointerMove(event) {
  if (!dragging.value || props.disabled) return
  emit('update:modelValue', valueFromPointer(event))
}

function onPointerUp() {
  dragging.value = false
}

/** ТЗ 5: ←/→ меняют значение слайдера */
function onKeydown(event) {
  if (props.disabled) return
  if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') {
    emit('update:modelValue', snap(props.modelValue - props.step))
    event.preventDefault()
  } else if (event.key === 'ArrowRight' || event.key === 'ArrowUp') {
    emit('update:modelValue', snap(props.modelValue + props.step))
    event.preventDefault()
  }
}
</script>

<template>
  <svg
    class="h-slider"
    :class="{ 'h-slider--dragging': dragging, 'h-slider--disabled': props.disabled }"
    width="160"
    height="40"
    viewBox="0 0 160 40"
    role="slider"
    :tabindex="props.disabled ? -1 : 0"
    :aria-label="props.ariaLabel"
    :aria-valuenow="props.modelValue"
    aria-valuemin="0"
    aria-valuemax="100"
    :aria-disabled="props.disabled || undefined"
    @pointerdown="onPointerDown"
    @pointermove="onPointerMove"
    @pointerup="onPointerUp"
    @pointercancel="onPointerUp"
    @keydown="onKeydown"
  >
    <!-- Трек высотой 4px (ТЗ 4.8) -->
    <line class="h-slider__track" :x1="TRACK_START" y1="20" :x2="TRACK_END" y2="20" />
    <!-- Заполнение — синее (ТЗ 1: working) -->
    <line
      v-if="props.modelValue > 0"
      class="h-slider__fill"
      :x1="TRACK_START"
      y1="20"
      :x2="xFor(props.modelValue)"
      y2="20"
    />
    <!-- Рифлёная ручка как в 4.4 (ТЗ 4.8) -->
    <g
      class="h-slider__handle-group"
      :class="{ 'h-slider__handle-group--dragging': dragging }"
      :transform="`translate(${xFor(props.modelValue) - 14} 0)`"
    >
      <rect class="h-slider__handle" x="0" y="0" width="28" height="40" rx="14" />
      <line class="h-slider__rib" x1="9" y1="14" x2="19" y2="14" />
      <line class="h-slider__rib" x1="9" y1="20" x2="19" y2="20" />
      <line class="h-slider__rib" x1="9" y1="26" x2="19" y2="26" />
    </g>
  </svg>
</template>

<style scoped>
.h-slider {
  display: block;
  cursor: pointer;
  touch-action: none;
}

.h-slider:focus-visible {
  outline: 2px solid var(--haven-blue);
  outline-offset: 2px;
  border-radius: 8px;
}

.h-slider__track {
  stroke: var(--haven-gray);
  stroke-width: 4;
  stroke-linecap: round;
}

.h-slider__fill {
  stroke: var(--haven-blue);
  stroke-width: 4;
  stroke-linecap: round;
}

.h-slider__handle-group {
  transition: transform var(--duration) var(--ease); /* ТЗ 5: 150–200ms */
}

.h-slider__handle-group--dragging {
  transition: none;
}

.h-slider__handle {
  fill: var(--haven-surface);
  filter: drop-shadow(0 2px 3px rgba(0, 0, 0, 0.14));
}

.h-slider__rib {
  stroke: var(--haven-gray);
  stroke-width: 1.5;
  stroke-linecap: round;
}

/* ТЗ 4: disabled — opacity 0.4, не реагирует */
.h-slider--disabled {
  opacity: 0.4;
  cursor: default;
}
</style>
