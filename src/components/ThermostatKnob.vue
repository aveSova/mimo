<script setup>
/**
 * Термостат-крутилка (ТЗ 4.1).
 * - Круг: 140px (desktop) / 128px (tablet) / 112px (mobile), радиус 50%,
 *   выпуклая неоморфная тень (ТЗ 1).
 * - 28 тиков 3×6px по внешнему краю (#D1D5DB), пройденная часть — синие,
 *   синяя точка-маркер 6px на активной позиции (ТЗ 4.1).
 * - В центре: значение «22°» (32px/500), «TARGET TEMP» (10px uppercase).
 * - Взаимодействие: drag по кругу, 16–30°, шаг 1°; ←/→ — ±1° (ТЗ 5).
 * - Значение — всегда целое + «°» (ТЗ 4.1).
 * Геометрия задаётся атрибутами SVG (cx/cy/transform) — inline-стили
 * запрещены (ТЗ 9).
 */
import { computed, ref } from 'vue'

const props = defineProps({
  /** Текущая температура (v-model) */
  modelValue: { type: Number, default: 22 },
  /** Нижняя граница (ТЗ 4.1: 16°) */
  min: { type: Number, default: 16 },
  /** Верхняя граница (ТЗ 4.1: 30°) */
  max: { type: Number, default: 30 },
  /** Подпись под значением (ТЗ 4.1: «TARGET TEMP») */
  label: { type: String, default: 'TARGET TEMP' },
  /** ТЗ 4: disabled — не реагирует на ввод */
  disabled: { type: Boolean, default: false },
})

const emit = defineEmits(['update:modelValue'])

const START_ANGLE = 135 // начало дуги — низ слева
const SWEEP = 270 // разворот дуги
const TICK_COUNT = 28 // ТЗ 4.1: 24–28 тиков
const SVG_CENTER = 70 // центр viewBox 140×140
const MARKER_RADIUS = 61 // радиус кольца тиков

const rootRef = ref(null)
const dragging = ref(false)

const ratio = computed(() => (props.modelValue - props.min) / (props.max - props.min))

const markerAngle = computed(() => START_ANGLE + ratio.value * SWEEP)

const ticks = computed(() =>
  Array.from({ length: TICK_COUNT }, (_, index) => {
    const progress = index / (TICK_COUNT - 1)
    return {
      angle: START_ANGLE + progress * SWEEP,
      passed: progress <= ratio.value + Number.EPSILON,
    }
  }),
)

const marker = computed(() => {
  const rad = (markerAngle.value * Math.PI) / 180
  return {
    cx: SVG_CENTER + MARKER_RADIUS * Math.cos(rad),
    cy: SVG_CENTER + MARKER_RADIUS * Math.sin(rad),
  }
})

function clampValue(value) {
  return Math.min(props.max, Math.max(props.min, Math.round(value)))
}

/** Угол указателя → значение термостата (мёртвая зона за дугой → ближайший край) */
function valueFromPointer(event) {
  const rect = rootRef.value.getBoundingClientRect()
  const centerX = rect.left + rect.width / 2
  const centerY = rect.top + rect.height / 2
  const angle = (Math.atan2(event.clientY - centerY, event.clientX - centerX) * 180) / Math.PI
  let relative = (angle - START_ANGLE) % 360
  if (relative < 0) relative += 360
  if (relative > SWEEP) {
    relative = relative < SWEEP + (360 - SWEEP) / 2 ? SWEEP : 0
  }
  return props.min + (relative / SWEEP) * (props.max - props.min)
}

function onPointerDown(event) {
  if (props.disabled) return
  dragging.value = true
  event.currentTarget.setPointerCapture(event.pointerId)
  emit('update:modelValue', clampValue(valueFromPointer(event)))
}

function onPointerMove(event) {
  if (!dragging.value || props.disabled) return
  emit('update:modelValue', clampValue(valueFromPointer(event)))
}

function onPointerUp() {
  dragging.value = false
}

/** ТЗ 5: ←/→ меняют значение дайла на 1° */
function onKeydown(event) {
  if (props.disabled) return
  if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') {
    emit('update:modelValue', clampValue(props.modelValue - 1))
    event.preventDefault()
  } else if (event.key === 'ArrowRight' || event.key === 'ArrowUp') {
    emit('update:modelValue', clampValue(props.modelValue + 1))
    event.preventDefault()
  }
}
</script>

<template>
  <div
    ref="rootRef"
    class="thermostat"
    :class="{ 'thermostat--dragging': dragging, 'thermostat--disabled': props.disabled }"
    role="slider"
    :tabindex="props.disabled ? -1 : 0"
    :aria-label="props.label"
    :aria-valuemin="props.min"
    :aria-valuemax="props.max"
    :aria-valuenow="props.modelValue"
    :aria-valuetext="`${Math.round(props.modelValue)}°`"
    :aria-disabled="props.disabled || undefined"
    @pointerdown="onPointerDown"
    @pointermove="onPointerMove"
    @pointerup="onPointerUp"
    @pointercancel="onPointerUp"
    @keydown="onKeydown"
  >
    <svg class="thermostat__svg" viewBox="0 0 140 140" aria-hidden="true">
      <!-- Тики 3×6px; пройденная часть — синяя (ТЗ 4.1).
           rotate() отсчитывает угол по часовой от 12:00, а угол маркера —
           экранный (0° = 3:00), поэтому к углу тика прибавляется 90°:
           тики встают ровно на позиции маркера, разрыв — снизу (ТЗ 4.1) -->
      <rect
        v-for="(tick, index) in ticks"
        :key="index"
        class="thermostat__tick"
        :class="{ 'thermostat__tick--passed': tick.passed }"
        x="68.5"
        y="6"
        width="3"
        height="6"
        rx="1.5"
        :transform="`rotate(${tick.angle + 90} ${SVG_CENTER} ${SVG_CENTER})`"
      />
      <!-- Синяя точка-маркер 6px на активной позиции (ТЗ 4.1) -->
      <circle class="thermostat__marker" :cx="marker.cx" :cy="marker.cy" r="3" />
    </svg>

    <div class="thermostat__readout">
      <span class="thermostat__value">{{ Math.round(props.modelValue) }}°</span>
      <span class="thermostat__label">{{ props.label }}</span>
    </div>
  </div>
</template>

<style scoped>
.thermostat {
  position: relative;
  width: 140px; /* ТЗ 4.1: desktop 140px */
  height: 140px;
  border-radius: 50%;
  background: var(--haven-surface);
  box-shadow:
    var(--shadow-raised),
    var(--shadow-highlight); /* ТЗ 4.1: выпуклая тень */
  cursor: grab;
  touch-action: none;
  user-select: none;
  transition: box-shadow var(--duration) var(--ease);
}

.thermostat:active,
.thermostat--dragging {
  cursor: grabbing;
  box-shadow: var(--shadow-pressed); /* ТЗ 4: при вращении — вдавлен */
}

.thermostat:focus-visible {
  outline: 2px solid var(--haven-blue);
  outline-offset: 3px;
}

.thermostat__svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

.thermostat__tick {
  fill: var(--haven-gray); /* ТЗ 4.1: деления #D1D5DB */
}

.thermostat__tick--passed {
  fill: var(--haven-blue); /* ТЗ 4.1: пройденная часть — синяя */
}

.thermostat__marker {
  fill: var(--haven-blue);
  /* ТЗ 5: дайлы — spring (лёгкий отскок) при смене значения */
  transition:
    cx 300ms cubic-bezier(0.34, 1.56, 0.64, 1),
    cy 300ms cubic-bezier(0.34, 1.56, 0.64, 1);
}

.thermostat--dragging .thermostat__marker {
  transition: none; /* при drag маркер идёт за указателем */
}

/* ТЗ 4: disabled — серые, opacity 0.4, не реагирует */
.thermostat--disabled {
  opacity: 0.4;
  cursor: default;
}

.thermostat__readout {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2px;
  pointer-events: none;
}

.thermostat__value {
  font-size: 32px; /* ТЗ 4.1: значение 32px/500 */
  font-weight: 500;
  line-height: 1;
  color: var(--haven-text);
}

.thermostat__label {
  font-size: 10px; /* ТЗ 1: подпись 10px uppercase */
  font-weight: 500;
  letter-spacing: 0.08em; /* ТЗ 1: letter-spacing 0.08em */
  text-transform: uppercase;
  color: var(--haven-text-muted);
}

@media (min-width: 768px) and (max-width: 1023.98px) {
  .thermostat {
    width: 128px; /* ТЗ 4.1: tablet 128px */
    height: 128px;
  }
}

@media (max-width: 767.98px) {
  .thermostat {
    width: 112px; /* ТЗ 4.1: mobile 112px */
    height: 112px;
  }
}
</style>
