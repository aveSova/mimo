<script setup>
/**
 * Volume-крутилка (ТЗ 3.5: «volume-крутилка со значением «42» и подписью «VOLUME»»).
 * Отдельной спецификации этой крутилки в ТЗ 4 нет, поэтому взаимодействие
 * следует общим правилам дайлов (ТЗ 5): дискретные значения, drag по кругу,
 * ←/→ — изменение значения. Шаг 1 (значение «42» — произвольное, ТЗ п. 6).
 * Визуально: белый круг с неоморфной тенью, «42» (28px/500) + «VOLUME»
 * (10px uppercase, letter-spacing 0.08em) — ТЗ 1, 3.5.
 * Насечки — как у термостата (ТЗ 4.1): 28 тиков 3×6px, разрыв снизу,
 * пройденная часть синяя и синхронизирована со значением, синяя точка-маркер.
 * 4 состояния (ТЗ 4): idle выпуклый, pressed вдавлен, disabled opacity 0.4.
 */
import { computed, ref } from 'vue'

const props = defineProps({
  /** Громкость 0–100 (v-model) */
  modelValue: { type: Number, default: 42 },
  step: { type: Number, default: 1 },
  disabled: { type: Boolean, default: false },
})

const emit = defineEmits(['update:modelValue'])

const START_ANGLE = 135 // начало дуги — низ слева (как у термостата, ТЗ 4.1)
const SWEEP = 270 // разворот дуги
const CENTER = 56 // центр viewBox 112×112
const MARKER_RADIUS = 49 // центр насечек: y=4..10 → радиус 52..46
const TICK_COUNT = 28 // ТЗ 4.1: 24–28 тиков

const rootRef = ref(null)
const dragging = ref(false)

const ratio = computed(() => props.modelValue / 100)

/** Тики как у термостата (ТЗ 4.1): синие — до текущего значения */
const ticks = computed(() =>
  Array.from({ length: TICK_COUNT }, (_, index) => {
    const progress = index / (TICK_COUNT - 1)
    return {
      angle: START_ANGLE + progress * SWEEP,
      passed: progress <= ratio.value + Number.EPSILON,
    }
  }),
)

const markerAngle = computed(() => START_ANGLE + ratio.value * SWEEP)

/** Синяя точка-маркер уровня громкости (как у дайлов ТЗ 4.1/4.3) */
const marker = computed(() => {
  const rad = (markerAngle.value * Math.PI) / 180
  return {
    cx: CENTER + MARKER_RADIUS * Math.cos(rad),
    cy: CENTER + MARKER_RADIUS * Math.sin(rad),
  }
})

function snap(value) {
  return Math.min(100, Math.max(0, Math.round(value / props.step) * props.step))
}

/** Угол указателя → значение 0–100 */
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

/** ТЗ 5: ←/→ меняют значение дайла */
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
  <div
    ref="rootRef"
    class="volume-knob"
    :class="{ 'volume-knob--dragging': dragging, 'volume-knob--disabled': props.disabled }"
    role="slider"
    tabindex="0"
    aria-label="Volume"
    aria-valuemin="0"
    aria-valuemax="100"
    :aria-valuenow="props.modelValue"
    :aria-disabled="props.disabled || undefined"
    @pointerdown="onPointerDown"
    @pointermove="onPointerMove"
    @pointerup="onPointerUp"
    @pointercancel="onPointerUp"
    @keydown="onKeydown"
  >
    <svg class="volume-knob__svg" viewBox="0 0 112 112" aria-hidden="true">
      <!-- Насечки 3×6px: разрыв снизу, пройденная часть синяя (ТЗ 4.1).
           rotate() отсчитывает от 12:00 → +90° к экранным углам -->
      <rect
        v-for="(tick, index) in ticks"
        :key="index"
        class="volume-knob__tick"
        :class="{ 'volume-knob__tick--passed': tick.passed }"
        x="54.5"
        y="4"
        width="3"
        height="6"
        rx="1.5"
        :transform="`rotate(${tick.angle + 90} ${CENTER} ${CENTER})`"
      />
      <circle class="volume-knob__marker" :cx="marker.cx" :cy="marker.cy" r="3" />
    </svg>

    <div class="volume-knob__readout">
      <span class="volume-knob__value">{{ Math.round(props.modelValue) }}</span>
      <span class="volume-knob__label">VOLUME</span>
    </div>
  </div>
</template>

<style scoped>
.volume-knob {
  position: relative;
  width: 112px;
  height: 112px;
  border-radius: 50%;
  background: var(--haven-surface);
  box-shadow:
    var(--shadow-raised),
    var(--shadow-highlight); /* ТЗ 1: выпуклая неоморфная тень */
  cursor: grab;
  touch-action: none;
  user-select: none;
  transition:
    box-shadow var(--duration) var(--ease),
    opacity var(--duration) var(--ease);
}

.volume-knob:active,
.volume-knob--dragging {
  cursor: grabbing;
  box-shadow: var(--shadow-pressed); /* ТЗ 4: pressed — вдавлена */
}

.volume-knob:focus-visible {
  outline: 2px solid var(--haven-blue);
  outline-offset: 3px;
}

/* ТЗ 4: disabled — серые, opacity 0.4, не реагирует */
.volume-knob--disabled {
  opacity: 0.4;
  cursor: default;
}

.volume-knob__svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

.volume-knob__tick {
  fill: var(--haven-gray); /* насечки как у термостата (ТЗ 4.1) */
}

.volume-knob__tick--passed {
  fill: var(--haven-blue); /* синхронизация со значением (ТЗ 4.1) */
}

.volume-knob__marker {
  fill: var(--haven-blue);
  /* ТЗ 5: spring-отскок при смене значения */
  transition:
    cx 300ms cubic-bezier(0.34, 1.56, 0.64, 1),
    cy 300ms cubic-bezier(0.34, 1.56, 0.64, 1);
}

.volume-knob--dragging .volume-knob__marker {
  transition: none; /* при drag маркер идёт за указателем */
}

.volume-knob__readout {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2px;
  pointer-events: none;
}

.volume-knob__value {
  font-size: 28px; /* ТЗ 1: крупные значения 28–36px/500 */
  font-weight: 500;
  line-height: 1;
  color: var(--haven-text);
}

.volume-knob__label {
  font-size: 10px; /* ТЗ 1: подпись 10px uppercase */
  font-weight: 500;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--haven-text-muted);
}
</style>
