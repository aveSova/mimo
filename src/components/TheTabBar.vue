<script setup>
/**
 * Фиксированный таб-бар для Tablet и Mobile (ТЗ п. 2.2, 2.3):
 * - высота 64px, фон #F4F4F6, 6 пунктов (ТЗ 2.3);
 * - иконка 22px, подпись 10px (ТЗ 2.3);
 * - активный пункт: иконка и текст синие (ТЗ 2.3);
 * Скрыт на Desktop (ТЗ 2.1) — там навигация в сайдбаре.
 */
import { NAV_ITEMS, useHavenState } from '@/composables/useHavenState.js'
import AppIcon from './AppIcon.vue'

const { activeNavId, selectNav } = useHavenState()
</script>

<template>
  <nav class="tab-bar" aria-label="Sections">
    <button
      v-for="item in NAV_ITEMS"
      :key="item.id"
      type="button"
      class="tab-item"
      :class="{ 'tab-item--active': item.id === activeNavId }"
      :aria-current="item.id === activeNavId ? 'page' : undefined"
      @click="selectNav(item.id)"
    >
      <AppIcon :name="item.icon" :size="22" class="tab-item__icon" />
      <span class="tab-item__label">{{ item.label }}</span>
    </button>
  </nav>
</template>

<style scoped>
/* ТЗ 2.2/2.3: таб-панель есть на Tablet и Mobile, на Desktop — сайдбар (ТЗ 2.1) */
.tab-bar {
  display: none;
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  height: 64px; /* ТЗ 2.3: высота 64px */
  background: var(--haven-bg); /* ТЗ 2.3: фон #F4F4F6 */
  z-index: 10;
  padding-bottom: env(safe-area-inset-bottom, 0);
}

@media (min-width: 768px) and (max-width: 1023.98px) {
  .tab-bar {
    display: grid;
    grid-template-columns: repeat(6, 1fr);
  }
}

@media (max-width: 767.98px) {
  .tab-bar {
    display: grid;
    grid-template-columns: repeat(6, 1fr);
  }
}

.tab-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
  border: none;
  background: transparent;
  font-family: inherit;
  color: var(--haven-text-muted); /* неактивные: вторичный текст (ТЗ 1) */
  cursor: pointer;
  border-radius: var(--radius-control);
  transition:
    color var(--duration) var(--ease),
    box-shadow var(--duration) var(--ease);
}

/* ТЗ 4: hover — лёгкий подъём + цветовой намёк */
.tab-item:hover {
  color: var(--haven-text);
}

.tab-item--active:hover {
  color: var(--haven-blue);
}

/* ТЗ 4: pressed — контрол вдавлен (внутренняя тень) */
.tab-item:active {
  box-shadow: var(--shadow-pressed);
}

.tab-item__label {
  font-size: 10px; /* ТЗ 2.3: подпись 10px */
}

/* Активный пункт: иконка и текст синие (ТЗ 2.3);
   выглядит вдавленным — как при нажатии */
.tab-item--active {
  color: var(--haven-blue);
  box-shadow: var(--shadow-pressed);
}

.tab-item--active .tab-item__label {
  font-weight: 600;
}
</style>
