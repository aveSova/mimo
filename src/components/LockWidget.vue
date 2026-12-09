<script setup>
/**
 * Виджет замка (ТЗ 4.6).
 * - Кольцо: 150px (desktop/tablet), 120px (mobile), толщина 3px.
 * - Цвет кольца: Locked — #E5484D; Standby — #F5A623; Unlocked — кольцо без
 *   заливки, красная иконка открытого замка на белом фоне (ТЗ 4.6).
 * - В центре: иконка замка 28px; состояние под кольцом 16px/600,
 *   подсказка 12px/#9CA3AF («Drag 90° to unlock» / «Drag 90° to lock»).
 * - Взаимодействие: drag по кругу на 90° (превью-дуга при повороте),
 *   Enter — unlock (ТЗ 5); цвет и иконка переключаются spring-анимацией
 *   300ms с лёгким отскоком (ТЗ 5).
 * Позиции — атрибуты SVG, inline-стилей нет (ТЗ 9).
 */
import { computed, ref } from 'vue'
import AppIcon from './AppIcon.vue'

const props = defineProps({
  /** Состояние замка: locked | standby | unlocked (v-model) */
  modelValue: {
    type: String,
    default: 'standby',
    validator: (value) => ['locked', 'standby', 'unlocked'].includes(value),
  },
  /** ТЗ 4: disabled — не реагирует на ввод */
  disabled: { type: Boolean, default: false },
})

const emit = defineEmits(['update:modelValue'])

/** Метаданные состояний (ТЗ 4.6 + уточнение заказчика):
 *  Unlocked — жёлтое кольцо и жёлтая иконка открытого замка */
const STATE_META = {
  locked: { label: 'Locked', hint: 'Drag 90° to unlock', color: 'var(--haven-red)', icon: 'lock' },
  standby: { label: 'Standby', hint: 'Drag 90° to unlock', color: 'var(--haven-yellow)', icon: 'lock' },
  unlocked: { label: 'Unlocked', hint: 'Drag 90° to lock', color: 'var(--haven-yellow)', icon: 'unlock' },
}

/** Наклон насечки по состоянию, градусы: открыто — повёрнуто на 90° (ТЗ 4.6) */
const STATE_ROTATION = { locked: 0, standby: 0, unlocked: 90 }

const CENTER = 75 // viewBox 150×150
const RING_RADIUS = 73.5 // толщина кольца 3px по краю
const UNLOCK_ANGLE = 90 // ТЗ 4.6: drag на 90°

const dialRef = ref(null)
const dragging = ref(false)
const startAngle = ref(0)
const delta = ref(0)
/** Базовый наклон на момент pointerdown — от него откладывается drag */
const baseRotation = ref(0)

const meta = computed(() => STATE_META[props.modelValue])

/** Кольцо: цвет по состоянию — Locked красный, Standby/Unlocked жёлтые */
const ringColor = computed(() => meta.value.color)

/** Насечка наклона: во время drag — база + дельта, иначе — по состоянию */
const rotation = computed(() => {
  if (!dragging.value) return STATE_ROTATION[props.modelValue]
  return Math.max(-90, Math.min(90, baseRotation.value + delta.value))
})

function polar(degrees) {
  const rad = (degrees * Math.PI) / 180
  return { x: CENTER + RING_RADIUS * Math.cos(rad), y: CENTER + RING_RADIUS * Math.sin(rad) }
}

function angleFromPointer(event) {
  const rect = dialRef.value.getBoundingClientRect()
  const centerX = rect.left + rect.width / 2
  const centerY = rect.top + rect.height / 2
  return ((Math.atan2(event.clientY - centerY, event.clientX - centerX) * 180) / Math.PI + 360) % 360
}

/** Превью-дуга при повороте (ТЗ 5) */
const previewPath = computed(() => {
  if (!dragging.value || delta.value === 0) return ''
  const from = polar(startAngle.value)
  const to = polar(startAngle.value + delta.value)
  const sweepFlag = delta.value > 0 ? 1 : 0
  return `M ${from.x.toFixed(2)} ${from.y.toFixed(2)} A ${RING_RADIUS} ${RING_RADIUS} 0 0 ${sweepFlag} ${to.x.toFixed(2)} ${to.y.toFixed(2)}`
})

function commit(nextState, event) {
  if (nextState !== props.modelValue) emit('update:modelValue', nextState)
  // насечка продолжает путь с нового состояния без скачка
  baseRotation.value = STATE_ROTATION[nextState]
  // продолжаем drag с новой стартовой точкой
  startAngle.value = angleFromPointer(event)
  delta.value = 0
}

function onPointerDown(event) {
  if (props.disabled) return
  dragging.value = true
  baseRotation.value = STATE_ROTATION[props.modelValue]
  startAngle.value = angleFromPointer(event)
  delta.value = 0
  event.currentTarget.setPointerCapture(event.pointerId)
}

function onPointerMove(event) {
  if (!dragging.value || props.disabled) return
  let difference = angleFromPointer(event) - startAngle.value
  difference = ((difference + 180) % 360 + 360) % 360 - 180 // в диапазоне ±180°
  difference = Math.max(-UNLOCK_ANGLE, Math.min(UNLOCK_ANGLE, difference))
  delta.value = difference
  if (Math.abs(difference) >= UNLOCK_ANGLE) {
    // ТЗ 4.6: поворот на 90° переключает состояние
    commit(difference > 0 ? 'unlocked' : 'locked', event)
  }
}

function onPointerUp() {
  dragging.value = false
  delta.value = 0
}

/** ТЗ 5: Enter — unlock замка */
function onKeydown(event) {
  if (props.disabled) return
  if (event.key === 'Enter') {
    commit('unlocked', event)
    event.preventDefault()
  }
}
</script>

<template>
  <div class="lock">
    <div
      ref="dialRef"
      class="lock__dial"
      :class="{ 'lock__dial--disabled': props.disabled }"
      role="button"
      :tabindex="props.disabled ? -1 : 0"
      :aria-label="`${meta.label}. ${meta.hint}`"
      :aria-disabled="props.disabled || undefined"
      @pointerdown="onPointerDown"
      @pointermove="onPointerMove"
      @pointerup="onPointerUp"
      @pointercancel="onPointerUp"
      @keydown="onKeydown"
    >
      <svg class="lock__svg" viewBox="0 0 150 150" aria-hidden="true">
        <!-- Кольцо 3px: Locked красное, Standby жёлтое, Unlocked без заливки -->
        <circle
          class="lock__ring"
          cx="75"
          cy="75"
          :r="RING_RADIUS"
          fill="none"
          stroke-width="3"
          :stroke="ringColor"
        />
        <!-- Превью-дуга при повороте (ТЗ 5) -->
        <path v-if="previewPath" class="lock__preview" :d="previewPath" fill="none" stroke-width="3" />
        <!-- Насечка наклона: показывает поворот кольца (по состоянию и при drag) -->
        <g
          class="lock__notch"
          :class="{ 'lock__notch--dragging': dragging }"
          :transform="`rotate(${rotation} ${CENTER} ${CENTER})`"
        >
          <rect x="73.5" y="0" width="3" height="6" rx="1.5" :fill="meta.color" />
        </g>
      </svg>

      <!-- Иконка замка 28px в центре (ТЗ 4.6) -->
      <span class="lock__icon">
        <AppIcon :name="meta.icon" :size="28" />
      </span>
    </div>

    <!-- Состояние и подсказка под кольцом (ТЗ 4.6) -->
    <span class="lock__state">{{ meta.label }}</span>
    <span class="lock__hint">{{ meta.hint }}</span>
  </div>
</template>

<style scoped>
.lock {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
}

.lock__dial {
  position: relative;
  width: 150px; /* ТЗ 4.6: 150px desktop/tablet */
  height: 150px;
  border-radius: 50%;
  cursor: grab;
  touch-action: none;
  user-select: none;
}

.lock__dial:focus-visible {
  outline: 2px solid var(--haven-blue);
  outline-offset: 4px;
  border-radius: 50%;
}

/* ТЗ 4: disabled — серые, opacity 0.4, не реагирует */
.lock__dial--disabled {
  opacity: 0.4;
  cursor: default;
}

.lock__svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

/* ТЗ 5: spring-переход цвета кольца 300ms с лёгким отскоком */
.lock__ring {
  transition: stroke 300ms cubic-bezier(0.34, 1.56, 0.64, 1);
}

.lock__preview {
  stroke: var(--haven-blue);
}

/* Насечка наклона: spring 300ms (ТЗ 5), при drag — без задержки */
.lock__notch {
  transition: transform 300ms cubic-bezier(0.34, 1.56, 0.64, 1);
}

.lock__notch--dragging {
  transition: none;
}

.lock__icon {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  display: flex;
  color: v-bind('meta.color');
  transition: color 300ms cubic-bezier(0.34, 1.56, 0.64, 1);
}

.lock__state {
  font-size: 16px; /* ТЗ 4.6: состояние 16px/600 */
  font-weight: 600;
  color: v-bind('meta.color'); /* цвет состояния: меняется вместе с кольцом */
  transition: color 300ms cubic-bezier(0.34, 1.56, 0.64, 1);
}

.lock__hint {
  font-size: 12px; /* ТЗ 4.6: подсказка 12px/#9CA3AF */
  color: var(--haven-text-muted);
}

@media (max-width: 767.98px) {
  .lock__dial {
    width: 120px; /* ТЗ 4.6: mobile 120px */
    height: 120px;
  }
}
</style>
