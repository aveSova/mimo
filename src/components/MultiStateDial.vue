<script setup>
/**
 * Многопозиционный дайл (ТЗ 4.3).
 * - Круг: 140px (desktop/tablet), 120px (mobile), выпуклый.
 * - Тики по кругу как у 4.1; в центре «MED» (32px/500), «FAN SPEED» (10px).
 * - Позиции: OFF → LOW → MED → HIGH.
 * - Переключение: клик по дайлу циклически или drag до метки (ТЗ 4.3).
 * - Под дайлом метки OFF/LOW/MED/HIGH (11px): активная 600 и подсвечена,
 *   остальные #9CA3AF (ТЗ 3.3).
 * - ←/→ — переход по позициям (ТЗ 5).
 * Позиции — атрибуты SVG, inline-стилей нет (ТЗ 9).
 */
import { computed, ref } from 'vue'

const props = defineProps({
  /** Активная позиция (v-model) */
  modelValue: { type: String, default: 'MED' },
  /** Подпись под значением (ТЗ 4.3: «FAN SPEED») */
  label: { type: String, default: 'FAN SPEED' },
  /** ТЗ 4: disabled — не реагирует на ввод */
  disabled: { type: Boolean, default: false },
})

const emit = defineEmits(['update:modelValue'])

/** Позиции и их углы: 4 равномерные точки по дуге 270° (как у 4.1) */
const POSITIONS = [
  { label: 'OFF', angle: 135 },
  { label: 'LOW', angle: 225 },
  { label: 'MED', angle: 315 },
  { label: 'HIGH', angle: 45 },
]

const TICK_COUNT = 28 // ТЗ 4.3: тики как у 4.1
const SVG_CENTER = 70
const MARKER_RADIUS = 61

const rootRef = ref(null)
const dragging = ref(false)
const moved = ref(false)
const pointerStart = ref({ x: 0, y: 0 })

const activeIndex = computed(() => {
  const index = POSITIONS.findIndex((position) => position.label === props.modelValue)
  return index === -1 ? 2 : index // fallback → MED
})

const ticks = computed(() =>
  Array.from({ length: TICK_COUNT }, (_, index) => {
    const progress = index / (TICK_COUNT - 1)
    return {
      // экранный угол (0° = 3:00); rotate() в шаблоне компенсируется +90°
      angle: 135 + progress * 270,
      // синхронизация с ползунком: тики до активной позиции — синие (ТЗ 4.1)
      passed: progress <= activeIndex.value / (POSITIONS.length - 1) + Number.EPSILON,
    }
  }),
)

const marker = computed(() => {
  const rad = (POSITIONS[activeIndex.value].angle * Math.PI) / 180
  return {
    cx: SVG_CENTER + MARKER_RADIUS * Math.cos(rad),
    cy: SVG_CENTER + MARKER_RADIUS * Math.sin(rad),
  }
})

/** Угол указателя → ближайшая позиция (drag до метки, ТЗ 4.3) */
function nearestPosition(event) {
  const rect = rootRef.value.getBoundingClientRect()
  const centerX = rect.left + rect.width / 2
  const centerY = rect.top + rect.height / 2
  const angle = ((Math.atan2(event.clientY - centerY, event.clientX - centerX) * 180) / Math.PI + 360) % 360
  let best = POSITIONS[0]
  let bestDistance = Number.POSITIVE_INFINITY
  for (const position of POSITIONS) {
    const raw = Math.abs(((position.angle - angle + 540) % 360) - 180)
    if (raw < bestDistance) {
      bestDistance = raw
      best = position
    }
  }
  return best.label
}

function onPointerDown(event) {
  if (props.disabled) return
  dragging.value = true
  moved.value = false
  pointerStart.value = { x: event.clientX, y: event.clientY }
  event.currentTarget.setPointerCapture(event.pointerId)
}

function onPointerMove(event) {
  if (!dragging.value || props.disabled) return
  const dx = event.clientX - pointerStart.value.x
  const dy = event.clientY - pointerStart.value.y
  if (Math.hypot(dx, dy) < 4) return // ещё не drag — это клик
  moved.value = true
  const target = nearestPosition(event)
  if (target !== props.modelValue) emit('update:modelValue', target)
}

function onPointerUp() {
  // Клик по дайлу — циклическое переключение (ТЗ 4.3)
  if (dragging.value && !moved.value) {
    const next = POSITIONS[(activeIndex.value + 1) % POSITIONS.length]
    emit('update:modelValue', next.label)
  }
  dragging.value = false
}

/** ТЗ 5: ←/→ переключают позиции дайла */
function onKeydown(event) {
  if (props.disabled) return
  if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') {
    const previous = (activeIndex.value + POSITIONS.length - 1) % POSITIONS.length
    emit('update:modelValue', POSITIONS[previous].label)
    event.preventDefault()
  } else if (event.key === 'ArrowRight' || event.key === 'ArrowUp') {
    const next = (activeIndex.value + 1) % POSITIONS.length
    emit('update:modelValue', POSITIONS[next].label)
    event.preventDefault()
  }
}
</script>

<template>
  <div class="dial-wrap">
    <div
      ref="rootRef"
      class="dial"
      :class="{ 'dial--dragging': dragging, 'dial--disabled': props.disabled }"
      role="slider"
      :tabindex="props.disabled ? -1 : 0"
      :aria-label="props.label"
      aria-valuemin="0"
      :aria-valuemax="POSITIONS.length - 1"
      :aria-valuenow="activeIndex"
      :aria-valuetext="props.modelValue"
      :aria-disabled="props.disabled || undefined"
      @pointerdown="onPointerDown"
      @pointermove="onPointerMove"
      @pointerup="onPointerUp"
      @pointercancel="onPointerUp"
      @keydown="onKeydown"
    >
      <svg class="dial__svg" viewBox="0 0 140 140" aria-hidden="true">
        <!-- Тики как у 4.1 (ТЗ 4.3): +90° к экранным углам — разрыв снизу,
             пройденная часть до активной позиции — синяя -->
        <rect
          v-for="(tick, index) in ticks"
          :key="index"
          class="dial__tick"
          :class="{ 'dial__tick--passed': tick.passed }"
          x="68.5"
          y="6"
          width="3"
          height="6"
          rx="1.5"
          :transform="`rotate(${tick.angle + 90} ${SVG_CENTER} ${SVG_CENTER})`"
        />
        <!-- Маркер активной позиции -->
        <circle class="dial__marker" :cx="marker.cx" :cy="marker.cy" r="3" />
      </svg>

      <div class="dial__readout">
        <span class="dial__value">{{ props.modelValue }}</span>
        <span class="dial__label">{{ props.label }}</span>
      </div>
    </div>

    <!-- Метки под дайлом (ТЗ 3.3): активная 600, остальные #9CA3AF -->
    <div class="dial__positions">
      <span
        v-for="position in POSITIONS"
        :key="position.label"
        class="dial__position"
        :class="{ 'dial__position--active': position.label === props.modelValue }"
      >
        {{ position.label }}
      </span>
    </div>
  </div>
</template>

<style scoped>
.dial-wrap {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}

.dial {
  position: relative;
  width: 140px; /* ТЗ 4.3: 140px desktop/tablet */
  height: 140px;
  border-radius: 50%;
  background: var(--haven-surface);
  box-shadow:
    var(--shadow-raised),
    var(--shadow-highlight);
  cursor: grab;
  touch-action: none;
  user-select: none;
  transition: box-shadow var(--duration) var(--ease);
}

.dial:active,
.dial--dragging {
  cursor: grabbing;
  box-shadow: var(--shadow-pressed); /* ТЗ 4: при вращении — вдавлен */
}

.dial:focus-visible {
  outline: 2px solid var(--haven-blue);
  outline-offset: 3px;
}

.dial__svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

.dial__tick {
  fill: var(--haven-gray);
}

.dial__tick--passed {
  fill: var(--haven-blue); /* синхронизация с активной позицией (ТЗ 4.1) */
}

.dial__marker {
  fill: var(--haven-blue);
  /* ТЗ 5: дайлы — spring (лёгкий отскок) при смене позиции */
  transition:
    cx 300ms cubic-bezier(0.34, 1.56, 0.64, 1),
    cy 300ms cubic-bezier(0.34, 1.56, 0.64, 1);
}

.dial--dragging .dial__marker {
  transition: none; /* при drag маркер идёт за указателем */
}

/* ТЗ 4: disabled — серые, opacity 0.4, не реагирует */
.dial--disabled {
  opacity: 0.4;
  cursor: default;
}

.dial__readout {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2px;
  pointer-events: none;
}

.dial__value {
  font-size: 32px; /* ТЗ 4.3: «MED» 32px/500 */
  font-weight: 500;
  line-height: 1;
  color: var(--haven-text);
}

.dial__label {
  font-size: 10px;
  font-weight: 500;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--haven-text-muted);
}

.dial__positions {
  display: flex;
  gap: 12px;
}

.dial__position {
  font-size: 11px; /* ТЗ 3.3: метки 11px */
  color: var(--haven-text-muted);
}

.dial__position--active {
  font-weight: 600; /* ТЗ 3.3: активная — 600 */
  color: var(--haven-blue); /* подсвечена (ТЗ 3.3) */
}

@media (max-width: 767.98px) {
  .dial {
    width: 120px; /* ТЗ 4.3: mobile 120px */
    height: 120px;
  }
}
</style>
