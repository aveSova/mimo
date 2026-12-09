<script setup>
/**
 * Каркас экрана «Haven» (ТЗ AGENTS.md, п. 2 «Каркас экрана»).
 *
 * Разметка по брейкпоинтам (ТЗ 7: 1440 — 4 колонки, 768 — 2, 375 — 1 + таб-бар):
 * - Desktop (1024px+): сайдбар 260px + контент с отступом 32px слева (ТЗ 2.1);
 * - Tablet (768–1023px): сайдбара нет, логотип вверху, снизу таб-бар (ТЗ 2.2);
 * - Mobile (<768px): топ-бар с логотипом, чипы со скроллом, таб-бар (ТЗ 2.3).
 * Карточки устройств на этом этапе не создаются (задание этапа — только каркас).
 */
import { RouterView } from 'vue-router'
import TheSidebar from './components/TheSidebar.vue'
import TheTabBar from './components/TheTabBar.vue'
import ScenarioChips from './components/ScenarioChips.vue'
import AppIcon from './components/AppIcon.vue'
</script>

<template>
  <div class="layout">
    <!-- Сайдбар: только Desktop (ТЗ 2.1) -->
    <TheSidebar class="layout__sidebar" />

    <div class="layout__content">
      <!-- Верхняя панель: ТЗ 2.1/2.2/2.3 -->
      <header class="top-bar">
        <!-- Логотип: на Desktop он в сайдбаре, здесь — только Tablet/Mobile (ТЗ 2.2, 2.3) -->
        <div class="top-bar__brand">
          <span class="top-bar__logo">Haven</span>
          <span class="top-bar__brand-sub">Maple House</span>
        </div>

        <!-- Чипы сценариев слева (ТЗ 2.1) -->
        <ScenarioChips class="top-bar__chips" />

        <div class="top-bar__right">
          <!-- Точка + «Home connected» (ТЗ 2.1, п. 6) -->
          <span class="top-bar__status">
            <span class="top-bar__status-dot" aria-hidden="true"></span>
            <span class="top-bar__status-text">Home connected</span>
          </span>

          <div class="top-bar__user">
            <!-- Аватар 40px круг (ТЗ 2.1), на Mobile 32px (ТЗ 2.3) -->
            <span class="top-bar__avatar" aria-hidden="true">
              <AppIcon :name="'user'" :size="20" />
            </span>
            <!-- Под аватаром: 21° outside · Partly cloudy (ТЗ 2.1) -->
            <span class="top-bar__weather">21° outside · Partly cloudy</span>
          </div>
        </div>
      </header>

      <!-- Контент: greeting + puck-кнопки + секция комнаты (ТЗ 2.1/2.2/2.3) -->
      <main class="page">
        <RouterView />
      </main>

      <!-- Внизу контента: точка + «All changes saved · Synced just now» (ТЗ 2.1) -->
      <p class="save-status">
        <span class="save-status__dot" aria-hidden="true"></span>
        All changes saved · Synced just now
      </p>

      <!-- Таб-бар: Tablet и Mobile, на Desktop скрыт (ТЗ 2.2, 2.3) -->
      <TheTabBar class="layout__tab-bar" />
    </div>
  </div>
</template>

<style scoped>
.layout {
  min-height: 100vh;
}

.layout__sidebar {
  display: none;
}

.layout__content {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

/* ---------- Верхняя панель ---------- */
.top-bar {
  display: flex;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
  padding: 16px;
}

/* Логотип виден на Tablet/Mobile; на Desktop живёт в сайдбаре (ТЗ 2.1 vs 2.2) */
.top-bar__brand {
  display: flex;
  flex-direction: column;
}

.top-bar__logo {
  font-size: 18px; /* ТЗ 2.3: Mobile «Haven» 18px/700 */
  font-weight: 700;
  color: var(--haven-text);
}

.top-bar__brand-sub {
  font-size: 11px; /* ТЗ 2.3: Mobile «Maple House» 11px */
  color: var(--haven-text-muted);
}

.top-bar__chips {
  order: 3;
  flex-basis: 100%; /* на Mobile чипы — отдельной строкой со скроллом (ТЗ 2.3) */
}

.top-bar__right {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-left: auto;
}

.top-bar__status {
  display: none; /* на Mobile статус скрыт (ТЗ 2.3: только логотип + аватар) */
  align-items: center;
  gap: 8px;
}

.top-bar__status-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--haven-blue); /* синяя точка — working (ТЗ 1) */
}

.top-bar__status-text {
  font-size: 13px; /* ТЗ 2.1 */
  color: var(--haven-text);
}

.top-bar__user {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
}

.top-bar__avatar {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px; /* ТЗ 2.3: Mobile аватар 32px */
  height: 32px;
  border-radius: 50%;
  background: var(--haven-surface);
  color: var(--haven-text-muted);
  box-shadow: var(--shadow-raised), var(--shadow-highlight);
}

.top-bar__weather {
  display: none; /* погода — только Desktop (ТЗ 2.1) */
  font-size: 13px;
  color: var(--haven-text-muted);
  white-space: nowrap;
}

/* ---------- Контент ---------- */
.page {
  flex: 1;
  padding: 0 16px; /* Mobile: карточки шириной экран − 32px (ТЗ 2.3) */
}

.save-status {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 16px;
  margin-bottom: 64px; /* запас над фиксированным таб-баром 64px (ТЗ 2.3) */
  font-size: 12px; /* ТЗ 2.1 */
  color: var(--haven-text-muted);
}

.save-status__dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--haven-blue);
}

/* ---------- Tablet (768px+): 2 колонки, сайдбара нет (ТЗ 2.2) ---------- */
@media (min-width: 768px) {
  .top-bar {
    padding: 16px 24px;
  }

  .top-bar__logo {
    font-size: 20px;
  }

  .top-bar__status {
    display: flex;
  }

  .top-bar__avatar {
    width: 40px; /* ТЗ 2.1: аватар 40px */
    height: 40px;
  }

  .page {
    padding: 0 24px;
  }

  .save-status {
    padding: 16px 24px; /* ТЗ 2.2: таб-бар и на Tablet */
  }
}

/* ---------- Desktop (1024px+): сайдбар + контент (ТЗ 2.1) ---------- */
@media (min-width: 1024px) {
  .layout {
    display: flex;
  }

  .layout__sidebar {
    display: flex;
    width: 260px; /* ТЗ 2.1: ширина сайдбара 260px */
    flex-shrink: 0;
  }

  .layout__content {
    flex: 1;
    min-width: 0;
  }

  .top-bar {
    padding: 24px 32px 0;
  }

  .top-bar__brand {
    display: none; /* ТЗ 2.1: на Desktop логотип только в сайдбаре */
  }

  .top-bar__chips {
    order: 0;
    flex-basis: auto; /* ТЗ 2.1: чипы слева, статус справа */
  }

  .top-bar__weather {
    display: block; /* ТЗ 2.1: погода под аватаром */
  }

  /* ТЗ 2.1: отступ контента от сайдбара 32px */
  .page {
    padding: 0 32px;
  }

  .save-status {
    padding: 16px 32px 32px;
    margin-bottom: 0;
  }

  .layout__tab-bar {
    display: none; /* ТЗ 2.1: на Desktop таб-бара нет */
  }
}
</style>
