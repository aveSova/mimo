<script setup>
/**
 * Тумблер (ТЗ 4.5).
 * - Размер: 44×24px (desktop/tablet), 40×22px (mobile), радиус 12px.
 * - OFF: трек #E5E7EB с внутренней тенью (вдавлен), белая ручка 20px слева.
 * - ON: трек слегка подсвечен синим по краю, ручка справа, метка «I» (10px).
 * - Переключение — клик или Space (нативная <button> ловит Space сам),
 *   анимация 150ms ease-out (ТЗ 5).
 * - Четыре состояния (ТЗ 4): idle (вдавленный трек), hover (намёк синим),
 *   pressed (ручка вдавлена), disabled (opacity 0.4, не реагирует).
 * Доступность (ТЗ 9): role="switch", aria-checked, aria-label.
 */
const props = defineProps({
  /** Состояние тумблера (v-model) */
  modelValue: { type: Boolean, default: false },
  /** Запрет ввода (ТЗ 4: disabled не реагирует) */
  disabled: { type: Boolean, default: false },
  /** Имя для screen readers */
  label: { type: String, default: 'Toggle' },
})

const emit = defineEmits(['update:modelValue'])

function onToggle() {
  if (props.disabled) return
  emit('update:modelValue', !props.modelValue)
}
</script>

<template>
  <button
    type="button"
    role="switch"
    class="toggle"
    :class="{ 'toggle--on': modelValue }"
    :aria-checked="modelValue"
    :aria-label="label"
    :disabled="disabled"
    @click="onToggle"
  >
    <!-- Метка «I» рядом с ручкой в положении ON (ТЗ 4.5) -->
    <span class="toggle__mark" aria-hidden="true">I</span>
    <span class="toggle__knob" aria-hidden="true"></span>
  </button>
</template>

<style scoped>
.toggle {
  position: relative;
  width: 44px; /* ТЗ 4.5: 44×24px */
  height: 24px;
  padding: 0;
  border: none;
  border-radius: 12px; /* ТЗ 4.5: радиус 12px */
  background: var(--haven-track); /* ТЗ 4.5: OFF — трек #E5E7EB */
  box-shadow: var(--shadow-pressed); /* ТЗ 4.5: внутренняя тень (вдавлен) */
  cursor: pointer;
  transition:
    box-shadow var(--duration) var(--ease),
    opacity var(--duration) var(--ease);
}

/* ТЗ 4: hover — цветовой намёк синим */
.toggle:hover {
  box-shadow:
    var(--shadow-pressed),
    inset 0 0 0 1px rgba(59, 130, 246, 0.35);
}

.toggle__knob {
  position: absolute;
  top: 2px;
  left: 2px;
  width: 20px; /* ТЗ 4.5: ручка белая 20px */
  height: 20px;
  border-radius: 50%;
  background: var(--haven-surface);
  box-shadow: var(--shadow-raised), var(--shadow-highlight);
  transition: transform var(--duration) var(--ease); /* ТЗ 5: 150ms ease-out */
}

/* ТЗ 4.5: ON — ручка справа */
.toggle--on .toggle__knob {
  transform: translateX(20px);
}

/* ТЗ 4: pressed — ручка вдавливается при удержании */
.toggle:active .toggle__knob {
  box-shadow: var(--shadow-pressed);
}

/* ТЗ 4.5: ON — трек слегка подсвечен синим по краю */
.toggle--on {
  box-shadow:
    var(--shadow-pressed),
    inset 0 0 0 1.5px rgba(59, 130, 246, 0.6);
}

/* ТЗ 4.5: метка «I» 10px/600 — только в положении ON */
.toggle__mark {
  position: absolute;
  top: 50%;
  left: 7px;
  transform: translateY(-50%);
  font-size: 10px;
  font-weight: 600;
  line-height: 1;
  color: var(--haven-text-muted);
  display: none;
}

.toggle--on .toggle__mark {
  display: block;
}

/* ТЗ 4: disabled — серые, opacity 0.4, не реагируют */
.toggle:disabled {
  opacity: 0.4;
  cursor: default;
}

.toggle:focus-visible {
  outline: 2px solid var(--haven-blue);
  outline-offset: 2px;
}

@media (max-width: 767.98px) {
  /* ТЗ 4.5: Mobile — 40×22px */
  .toggle {
    width: 40px;
    height: 22px;
    border-radius: 11px;
  }

  .toggle__knob {
    width: 18px;
    height: 18px;
  }

  .toggle--on .toggle__knob {
    transform: translateX(18px);
  }
}
</style>
