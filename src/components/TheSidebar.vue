<script setup>
/**
 * Сайдбар для Desktop (ТЗ п. 2.1):
 * - ширина 260px, фон страницы (без заливки);
 * - сверху логотип «Haven» (24px/700) + «Maple House» (12px/#9CA3AF);
 * - навигация 44px высотой, иконка 20px + текст 14px;
 * - активный пункт — белая пилюля с неоморфной тенью, иконка синяя (ТЗ 2.1);
 * - внизу блок статуса синхронизации (ТЗ 2.1);
 * - ряд «All off» + «+» и StatusPill из ТЗ 4.8 (размещение — по решению
 *   заказчика, в сайдбаре).
 * Сайдбар скрыт на Tablet/Mobile (ТЗ п. 2.2, 2.3) — там навигация в таб-баре.
 */
import { NAV_ITEMS, useHavenState } from '@/composables/useHavenState.js'
import AppIcon from './AppIcon.vue'
import PillButton from './PillButton.vue'
import RoundIconButton from './RoundIconButton.vue'
import StatusPill from './StatusPill.vue'

const { activeNavId, selectNav, allDevicesOff } = useHavenState()
</script>

<template>
  <aside class="sidebar" aria-label="Main navigation">
    <!-- Логотип: ТЗ 2.1 -->
    <div class="sidebar__brand">
      <span class="sidebar__logo">Haven</span>
      <span class="sidebar__brand-sub">Maple House</span>
    </div>

    <nav class="sidebar__nav">
      <button
        v-for="item in NAV_ITEMS"
        :key="item.id"
        type="button"
        class="nav-item"
        :class="{ 'nav-item--active': item.id === activeNavId }"
        :aria-current="item.id === activeNavId ? 'page' : undefined"
        @click="selectNav(item.id)"
      >
        <AppIcon
          :name="item.icon"
          :size="20"
          class="nav-item__icon"
        />
        <span class="nav-item__label">{{ item.label }}</span>
      </button>
    </nav>

    <!-- ТЗ 4.8: «All off» (пилюля 96×40) + круглая кнопка «+» (40px) -->
    <div class="sidebar__actions">
      <PillButton size="sm" label="All off" @click="allDevicesOff" />
      <RoundIconButton label="Add device" />
    </div>

    <!-- Нижний статус: ТЗ 2.1 + StatusPill (ТЗ 4.8) -->
    <div class="sidebar__status">
      <StatusPill class="sidebar__status-pill" text="Working" status="working" />
      <span class="sidebar__status-title">EVERYTHING IN SYNC</span>
      <span class="sidebar__status-devices">12 devices online</span>
      <span class="sidebar__status-time">Last synced just now</span>
    </div>
  </aside>
</template>

<style scoped>
/* ТЗ 2.1: сайдбар только на Desktop (1024px+ покрывает брейкпоинт 1440px) */
.sidebar {
  display: none;
}

@media (min-width: 1024px) {
  .sidebar {
    display: flex;
    flex-direction: column;
    width: 260px;
    flex-shrink: 0;
    padding: 32px 24px;
    background: var(--haven-bg); /* ТЗ 2.1: фон страницы, без заливки */
  }
}

/* Логотип: ТЗ 2.1 — Haven 24px/700, Maple House 12px/#9CA3AF */
.sidebar__brand {
  display: flex;
  flex-direction: column;
  gap: 2px;
  margin-bottom: 32px;
}

.sidebar__logo {
  font-size: 24px;
  font-weight: 700;
  color: var(--haven-text);
}

.sidebar__brand-sub {
  font-size: 12px;
  color: var(--haven-text-muted);
}

/* Навигация: ТЗ 2.1 — пункты 44px высотой */
.sidebar__nav {
  display: flex;
  flex-direction: column;
  gap: 4px;
  flex: 1;
}

.nav-item {
  display: flex;
  align-items: center;
  gap: 12px;
  height: 44px;
  padding: 0 16px;
  border: none;
  border-radius: var(--radius-pill); /* белая «пилюля» (ТЗ 2.1) */
  background: transparent;
  font-family: inherit;
  font-size: 14px;
  color: var(--haven-text-muted);
  cursor: pointer;
  transition:
    background var(--duration) var(--ease),
    color var(--duration) var(--ease),
    box-shadow var(--duration) var(--ease);
}

.nav-item__icon {
  color: currentColor; /* неактивная иконка #9CA3AF (ТЗ 2.1) */
}

/* ТЗ 4: hover — только цветовой намёк текста, без выпирания */
.nav-item:hover {
  color: var(--haven-text);
}

.nav-item:active {
  /* ТЗ 4: pressed — вдавленное состояние (внутренняя тень) */
  box-shadow: var(--shadow-pressed);
}

/* Активный пункт: белая пилюля, выглядит вдавленным — как при нажатии */
.nav-item--active {
  background: var(--haven-surface);
  color: var(--haven-text);
  font-weight: 600;
  box-shadow: var(--shadow-pressed);
}

.nav-item--active .nav-item__icon {
  color: var(--haven-blue); /* ТЗ 2.1: иконка активного пункта синяя */
}

/* ТЗ 4.8: ряд «All off» + «+» над статус-блоком */
.sidebar__actions {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 16px;
  margin-bottom: 24px;
}

/* Нижний статус: ТЗ 2.1 */
.sidebar__status {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.sidebar__status-pill {
  align-self: flex-start;
  margin-bottom: 8px;
}

.sidebar__status-title {
  font-size: 10px;
  font-weight: 600;
  text-transform: uppercase;
  color: var(--haven-text-muted);
}

.sidebar__status-devices {
  font-size: 14px;
  font-weight: 600;
  color: var(--haven-text);
}

.sidebar__status-time {
  font-size: 12px;
  color: var(--haven-text-muted);
}
</style>
