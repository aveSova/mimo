<script setup>
/**
 * Дуговой слайдер (ТЗ 4.2).
 * - Дуга: радиус 80px, разворот 140° (в диапазоне 120–150°),
 *   толщина штриха 6px, скруглённые концы.
 * - Пройденная часть — синяя (#3B82F6), оставшаяся — #D1D5DB (ТЗ 1).
 * - Ручка: белый круг 20px с тенью, на конце дуги.
 * - В центре под дугой: «65%» (28px/600), ниже «BRIGHTNESS» (10px uppercase).
 * - Диапазон 0–100%, шаг 5%, drag ручки по дуге, поддержка touch
 *   (touch-action: none), ←/→ — ±5% (ТЗ 5).
 * mini-вариант (ТЗ 3.1 «мини-дуга 48px»): дуга без значения и подписи.
 * Позиции — атрибуты SVG (cx/cy/dasharray), inline-стилей нет (ТЗ 9).
 */
import { computed, ref } from 'vue'

const props = defineProps({
  /** Значение 0–100 (v-model) */
  modelValue: { type: Number, default: 65 },
  /** Мини-дуга без подписи (ТЗ 3.1) */
  mini: { type: Boolean, default: false },
  /** Доступное имя */
  ariaLabel: { type: String, default: 'Brightness' },
  /** ТЗ 4: disabled — не реагирует на ввод */
  disabled: { type: Boolean, default: false },
})

const emit = defineEmits(['update:modelValue'])

const START_ANGLE = 200
const SWEEP = 140
const STEP = 5 // ТЗ 4.2: шаг 5%

const svgRef = ref(null)
const dragging = ref(false)

/** Геометрия: обычная (ТЗ 4.2) и мини (ТЗ 3.1: 48px) */
const geo = computed(() =>
  props.mini
    ? { vbW: 60, vbH: 34, cx: 30, cy: 28, r: 24, stroke: 4 }
    : { vbW: 180, vbH: 100, cx: 90, cy: 90, r: 80, stroke: 6 },
)

function polar(g, degrees) {
  const rad = (degrees * Math.PI) / 180
  return { x: g.cx + g.r * Math.cos(rad), y: g.cy + g.r * Math.sin(rad) }
}

const arcPath = computed(() => {
  const g = geo.value
  const from = polar(g, START_ANGLE)
  const to = polar(g, START_ANGLE + SWEEP)
  return `M ${from.x.toFixed(2)} ${from.y.toFixed(2)} A ${g.r} ${g.r} 0 0 1 ${to.x.toFixed(2)} ${to.y.toFixed(2)}`
})

const ratio = computed(() => props.modelValue / 100)
const progress = computed(() => (ratio.value * 100).toFixed(2))
const handle = computed(() => polar(geo.value, START_ANGLE + ratio.value * SWEEP))

function snap(value) {
  return Math.min(100, Math.max(0, Math.round(value / STEP) * STEP))
}

/** Угол указателя → значение 0–100 с шагом 5 */
function valueFromPointer(event) {
  const g = geo.value
  const rect = svgRef.value.getBoundingClientRect()
  const centerX = rect.left + (g.cx / g.vbW) * rect.width
  const centerY = rect.top + (g.cy / g.vbH) * rect.height
  const angle = (Math.atan2(event.clientY - centerY, event.clientX - centerX) * 180) / Math.PI
  let relative = (angle - START_ANGLE) % 360
  if (relative < 0) relative += 360
  if (relative > SWEEP) {
    relative = relative < SWEEP + (360 - SWEEP) / 2 ? SWEEP : 0
  }
  return snap((relative / SWEEP) * 100)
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
    emit('update:modelValue', snap(props.modelValue - STEP))
    event.preventDefault()
  } else if (event.key === 'ArrowRight' || event.key === 'ArrowUp') {
    emit('update:modelValue', snap(props.modelValue + STEP))
    event.preventDefault()
  }
}
</script>

<template>
  <div
    class="arc"
    :class="{
      'arc--mini': props.mini,
      'arc--dragging': dragging,
      'arc--disabled': props.disabled,
    }"
    role="slider"
    :tabindex="props.disabled ? -1 : 0"
    :aria-label="props.ariaLabel"
    aria-valuemin="0"
    aria-valuemax="100"
    :aria-valuenow="props.modelValue"
    :aria-disabled="props.disabled || undefined"
    @keydown="onKeydown"
  >
    <svg
      ref="svgRef"
      class="arc__svg"
      :viewBox="`0 0 ${geo.vbW} ${geo.vbH}`"
      @pointerdown="onPointerDown"
      @pointermove="onPointerMove"
      @pointerup="onPointerUp"
      @pointercancel="onPointerUp"
    >
      <!-- Оставшаяся часть дуги — #D1D5DB (ТЗ 4.2) -->
      <path class="arc__track" :d="arcPath" :stroke-width="geo.stroke" />
      <!-- Пройденная часть — синяя (ТЗ 4.2) -->
      <path
        class="arc__progress"
        :d="arcPath"
        pathLength="100"
        :stroke-dasharray="`${progress} 100`"
        :stroke-width="geo.stroke"
      />
      <!-- Ручка: белый круг 20px (r=10) (ТЗ 4.2) -->
      <circle class="arc__handle" :cx="handle.x" :cy="handle.y" :r="props.mini ? 5 : 10" />
    </svg>

    <!-- Значение под дугой: «65%» 28/600 + «BRIGHTNESS» (ТЗ 4.2) -->
    <div v-if="!props.mini" class="arc__readout">
      <span class="arc__value">{{ props.modelValue }}%</span>
      <span class="arc__label">BRIGHTNESS</span>
    </div>
  </div>
</template>

<style scoped>
.arc {
  width: 160px; /* ТЗ 4.2: дуга ~160px */
  outline-offset: 4px;
}

.arc--mini {
  width: 48px; /* ТЗ 3.1: мини-дуга 48px */
}

.arc:focus-visible {
  outline: 2px solid var(--haven-blue);
}

.arc__svg {
  display: block;
  width: 100%;
  height: auto;
  overflow: visible;
  cursor: pointer;
  touch-action: none; /* поддержка touch (ТЗ 4.2) */
}

.arc__track {
  fill: none;
  stroke: var(--haven-gray); /* остаток дуги (ТЗ 4.2) */
  stroke-linecap: round;
}

.arc__progress {
  fill: none;
  stroke: var(--haven-blue); /* пройденная часть (ТЗ 4.2) */
  stroke-linecap: round;
  transition: stroke-dasharray var(--duration) var(--ease);
}

.arc__handle {
  fill: var(--haven-surface);
  filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.18));
  transition:
    cx var(--duration) var(--ease),
    cy var(--duration) var(--ease); /* ТЗ 5: 150–200ms ease-out */
}

.arc--dragging .arc__handle {
  transition: none; /* ручка идёт за указателем при drag (ТЗ 5) */
}

/* ТЗ 4: disabled — серые, opacity 0.4, не реагирует */
.arc--disabled {
  opacity: 0.4;
}

.arc--disabled .arc__svg {
  cursor: default;
}

.arc__readout {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  margin-top: 4px;
}

.arc__value {
  font-size: 28px; /* ТЗ 4.2: «65%» 28px/600 */
  font-weight: 600;
  line-height: 1;
  color: var(--haven-text);
}

.arc__label {
  font-size: 10px; /* ТЗ 1: подпись 10px uppercase */
  font-weight: 500;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--haven-text-muted);
}
</style>
