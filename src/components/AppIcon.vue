<script setup>
/**
 * Единый набор линейных иконок каркаса (ТЗ п. 2: навигация, статус, пульты комнат).
 * Иконки рисуются currentColor — цвет состояния задаётся стилями родителя
 * (ТЗ 2.1: активная иконка синяя, неактивная — #9CA3AF).
 * Все пути — stroke-контуры: градиенты запрещены (ТЗ 1).
 */
const props = defineProps({
  /** Имя иконки из ICON_PATHS */
  name: { type: String, required: true },
  /** Размер в px (ТЗ 2.1: иконка навигации 20px) */
  size: { type: Number, default: 20 },
})

/** Карта иконок: имя -> массив SVG-путей (viewBox 24x24) */
const ICON_PATHS = {
  // Rooms (ТЗ 2.1) — дом
  home: ['M3.5 10.8 12 4l8.5 6.8', 'M6 9.5V20h4.5v-5h3V20H18V9.5'],
  // Lighting — лампочка
  bulb: [
    'M12 3a6 6 0 0 0-3.5 10.9c.6.4 1 1.1 1 1.9h5c0-.8.4-1.5 1-1.9A6 6 0 0 0 12 3z',
    'M9.5 18.5h5',
    'M10.5 21h3',
  ],
  // Climate — термометр
  thermometer: ['M14 14.7V5a2 2 0 1 0-4 0v9.7a4 4 0 1 0 4 0z'],
  // Security — щит
  shield: ['M12 3.5 5.5 6.2v5.1c0 4.3 2.8 8 6.5 9.4 3.7-1.4 6.5-5.1 6.5-9.4V6.2z'],
  // Media — динамик (ТЗ 3.5: иконка динамика)
  speaker: [
    'M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z',
    'M15.5 9a4.5 4.5 0 0 1 0 6',
    'M18 6.5a8 8 0 0 1 0 11',
  ],
  // Energy — молния (ТЗ 3.6: иконка молнии)
  bolt: ['M13 2.5 4.5 13.5H10L9.5 21.5 18.5 10H13z'],
  // Аватар пользователя (ТЗ 2.2: круг 40px)
  user: ['M15.5 8a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0', 'M5 20c1.4-3.4 4.1-5.2 7-5.2s5.6 1.8 7 5.2'],
}
</script>

<template>
  <svg
    :width="props.size"
    :height="props.size"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.75"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
    focusable="false"
  >
    <path v-for="(d, index) in ICON_PATHS[props.name]" :key="index" :d="d" />
  </svg>
</template>
