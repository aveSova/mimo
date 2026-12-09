<script setup>
/**
 * Пятиканальный диммер (ТЗ 4.4).
 * - 5 вертикальных каналов, шаг между ними 44px (в диапазоне 40–48px).
 * - Канал: трек высотой 120px, толщина 4px, #D1D5DB; заполнение снизу —
 *   синее, высота по значению (ТЗ 1: синий = working).
 * - Ручка: белая «таблетка» 28×40px с тремя рёбрами, радиус 14px.
 * - Над каналом значение «80%» (12px/600), под каналом подпись (10px/#9CA3AF).
 * - Drag ручки вертикально, шаг 5%; ←/→ — ±5% (ТЗ 5).
 * Позиции — атрибуты SVG (y/transform), inline-стилей нет (ТЗ 9).
 */
import { computed, ref } from 'vue'

const props = defineProps({
  /** Значения каналов 0–100, шаг 5 (v-model) */
  modelValue: { type: Array, required: true },
  /** Подписи каналов: Main, Desk, Wall, LED, Art (ТЗ п. 6) */
  labels: { type: Array, required: true },
  /** ТЗ 4: disabled — не реагирует на ввод */
  disabled: { type: Boolean, default: false },
})

const emit = defineEmits(['update:modelValue'])

const TRACK_TOP = 4
const TRACK_BOTTOM = 116
const TRACK_SPAN = TRACK_BOTTOM - TRACK_TOP
const HANDLE_HEIGHT = 40
const STEP = 5

const dragging = ref(false)

function yFor(value) {
  return TRACK_TOP + (1 - value / 100) * TRACK_SPAN
}

function handleY(value) {
  return Math.min(120 - HANDLE_HEIGHT, Math.max(0, yFor(value) - HANDLE_HEIGHT / 2))
}

function snap(value) {
  return Math.min(100, Math.max(0, Math.round(value / STEP) * STEP))
}

function setValue(index, value) {
  const next = [...props.modelValue]
  next[index] = value
  emit('update:modelValue', next)
}

/** Указатель → значение канала (пересчёт по высоте трека 120px) */
function valueFromPointer(event) {
  const rect = event.currentTarget.getBoundingClientRect()
  const y = ((event.clientY - rect.top) / rect.height) * 120
  const clamped = Math.min(TRACK_BOTTOM, Math.max(TRACK_TOP, y))
  return snap((1 - (clamped - TRACK_TOP) / TRACK_SPAN) * 100)
}

function onPointerDown(event, index) {
  if (props.disabled) return
  dragging.value = true
  event.currentTarget.setPointerCapture(event.pointerId)
  setValue(index, valueFromPointer(event))
}

function onPointerMove(event, index) {
  if (!dragging.value || props.disabled) return
  setValue(index, valueFromPointer(event))
}

function onPointerUp() {
  dragging.value = false
}

/** ТЗ 5: ←/→ меняют значение слайдера */
function onKeydown(event, index) {
  if (props.disabled) return
  if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') {
    setValue(index, snap(props.modelValue[index] - STEP))
    event.preventDefault()
  } else if (event.key === 'ArrowRight' || event.key === 'ArrowUp') {
    setValue(index, snap(props.modelValue[index] + STEP))
    event.preventDefault()
  }
}

/** Текущий индекс активного канала для aria (каждый канал отдельный slider) */
const channelValues = computed(() => props.modelValue)
</script>

<template>
  <div class="dimmer" :class="{ 'dimmer--disabled': props.disabled }">
    <div v-for="(label, index) in props.labels" :key="label" class="dimmer__channel">
      <!-- Над каналом: значение 12px/600 (ТЗ 4.4) -->
      <span class="dimmer__value">{{ channelValues[index] }}%</span>

      <svg
        class="dimmer__slider"
        width="28"
        height="120"
        viewBox="0 0 28 120"
        role="slider"
        :tabindex="props.disabled ? -1 : 0"
        :aria-label="label"
        :aria-valuenow="channelValues[index]"
        aria-valuemin="0"
        aria-valuemax="100"
        :aria-disabled="props.disabled || undefined"
        @pointerdown="onPointerDown($event, index)"
        @pointermove="onPointerMove($event, index)"
        @pointerup="onPointerUp"
        @pointercancel="onPointerUp"
        @keydown="onKeydown($event, index)"
      >
        <!-- Трек 4px #D1D5DB (ТЗ 4.4) -->
        <line class="dimmer__track" x1="14" y1="4" x2="14" y2="116" />
        <!-- Заполнение снизу — синее (ТЗ 4.4) -->
        <line
          v-if="channelValues[index] > 0"
          class="dimmer__fill"
          x1="14"
          :y1="yFor(channelValues[index])"
          x2="14"
          y2="116"
        />
        <!-- Ручка 28×40, радиус 14, три ребра (ТЗ 4.4) -->
        <g
          class="dimmer__handle-group"
          :class="{ 'dimmer__handle-group--dragging': dragging }"
          :transform="`translate(0 ${handleY(channelValues[index])})`"
        >
          <rect class="dimmer__handle" x="0" y="0" width="28" height="40" rx="14" />
          <line class="dimmer__rib" x1="9" y1="14" x2="19" y2="14" />
          <line class="dimmer__rib" x1="9" y1="20" x2="19" y2="20" />
          <line class="dimmer__rib" x1="9" y1="26" x2="19" y2="26" />
        </g>
      </svg>

      <!-- Под каналом: подпись 10px/#9CA3AF (ТЗ 4.4) -->
      <span class="dimmer__label">{{ label }}</span>
    </div>
  </div>
</template>

<style scoped>
/* Шаг между каналами 44px (ТЗ 4.4: 40–48px) */
.dimmer {
  display: flex;
  justify-content: center;
  gap: 16px;
}

.dimmer__channel {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}

.dimmer__value {
  font-size: 12px; /* ТЗ 4.4: значение «80%» 12px/600 */
  font-weight: 600;
  color: var(--haven-text);
}

.dimmer__label {
  font-size: 10px; /* ТЗ 4.4: подпись 10px/#9CA3AF */
  color: var(--haven-text-muted);
}

.dimmer__slider {
  cursor: pointer;
  touch-action: none;
}

.dimmer__slider:focus-visible {
  outline: 2px solid var(--haven-blue);
  outline-offset: 2px;
  border-radius: 4px;
}

.dimmer__track {
  stroke: var(--haven-gray);
  stroke-width: 4;
  stroke-linecap: round;
}

.dimmer__fill {
  stroke: var(--haven-blue);
  stroke-width: 4;
  stroke-linecap: round;
}

.dimmer__handle-group {
  transition: transform var(--duration) var(--ease); /* ТЗ 5: 150–200ms */
}

.dimmer__handle-group--dragging {
  transition: none; /* ручка идёт за указателем при drag */
}

/* ТЗ 4: disabled — серые, opacity 0.4, не реагирует */
.dimmer--disabled {
  opacity: 0.4;
}

.dimmer--disabled .dimmer__slider {
  cursor: default;
}

.dimmer__handle {
  fill: var(--haven-surface);
  filter: drop-shadow(0 2px 3px rgba(0, 0, 0, 0.14));
}

.dimmer__rib {
  stroke: var(--haven-gray);
  stroke-width: 1.5;
  stroke-linecap: round;
}
</style>
