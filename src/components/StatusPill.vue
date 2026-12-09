<script setup>
/**
 * Статус-пилюля (ТЗ 4.8 «Status pill»).
 * - Высота 28px, padding 0 12px, радиус 14px, белая поверхность.
 * - Точка 6px слева: Off — серая, Working — синяя (ТЗ 1: серый=off,
 *   синий=working) + текст 12px.
 * Отображаемый индикатор, не интерактивный контроль — состояния ТЗ 4
 * (idle/hover/pressed/disabled) не применяются.
 */
const props = defineProps({
  /** Текст статуса */
  text: { type: String, required: true },
  /** 'working' — синяя точка, 'off' — серая (ТЗ 4.8) */
  status: {
    type: String,
    default: 'working',
    validator: (v) => ['working', 'off'].includes(v),
  },
})
</script>

<template>
  <span class="status-pill">
    <span
      class="status-pill__dot"
      :class="{ 'status-pill__dot--off': props.status === 'off' }"
      aria-hidden="true"
    ></span>
    <span class="status-pill__text">{{ props.text }}</span>
  </span>
</template>

<style scoped>
.status-pill {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 28px; /* ТЗ 4.8: высота 28px */
  padding: 0 12px; /* ТЗ 4.8: padding 0 12px */
  border-radius: 14px; /* ТЗ 4.8: радиус 14px */
  background: var(--haven-surface); /* ТЗ 4.8: белая */
  box-shadow:
    var(--shadow-raised),
    var(--shadow-highlight);
}

.status-pill__dot {
  width: 6px; /* ТЗ 4.8: точка 6px */
  height: 6px;
  border-radius: 50%;
  background: var(--haven-blue); /* ТЗ 1: working — синий */
}

.status-pill__dot--off {
  background: var(--haven-gray); /* ТЗ 1: off — серый */
}

.status-pill__text {
  font-size: 12px; /* ТЗ 4.8: текст 12px */
  color: var(--haven-text);
}
</style>
