<script setup>
/**
 * Карточка Energy (ТЗ 3.6):
 * - заголовок «Energy», иконка молнии синяя в углу;
 * - по центру: «8.4» (36px/500), «kWh used today» (12px/#9CA3AF);
 * - бар-чарт: ~14 столбиков 8px шириной, зазор 6px, высота 10–64px;
 *   текущий час 14:00 — синий, остальные #D1D5DB (ТЗ 1: синий=working);
 *   подписи 08:00, 14:00, 20:00 (10px);
 * - внизу: «12% less than yesterday» (12px/#9CA3AF).
 * Высоты столбиков заданы через :nth-child в CSS — inline-стили запрещены (ТЗ 9).
 */
import BaseCard from './BaseCard.vue'
import AppIcon from './AppIcon.vue'
</script>

<template>
  <BaseCard title="Energy" class="energy-card">
    <template #aside>
      <!-- ТЗ 3.6: иконка молнии синяя в углу (working — ТЗ 1) -->
      <AppIcon :name="'bolt'" :size="20" class="energy-card__icon" />
    </template>

    <div class="energy-card__summary">
      <span class="energy-card__value">8.4</span>
      <span class="energy-card__unit">kWh used today</span>
    </div>

    <div class="energy-card__chart">
      <div class="energy-card__bars" aria-hidden="true">
        <!-- ~14 столбиков (ТЗ 3.6), высоты — через :nth-child ниже -->
        <span v-for="index in 14" :key="index" class="energy-card__bar"></span>
      </div>
      <!-- ТЗ 3.6: подписи под осями 10px -->
      <div class="energy-card__axis">
        <span>08:00</span>
        <span>14:00</span>
        <span>20:00</span>
      </div>
    </div>

    <p class="energy-card__footnote">12% less than yesterday</p>
  </BaseCard>
</template>

<style scoped>
/* ТЗ 2.1: карточки Media/Energy/лампы ~300px высотой */
.energy-card {
  min-height: 300px;
}

.energy-card__icon {
  color: var(--haven-blue); /* ТЗ 3.6: иконка молнии синяя */
}

.energy-card__summary {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  margin-top: 16px;
}

.energy-card__value {
  font-size: 36px; /* ТЗ 3.6: «8.4» 36px */
  font-weight: 500;
  line-height: 1.1;
  color: var(--haven-text);
}

.energy-card__unit {
  font-size: 12px; /* ТЗ 3.6: «kWh used today» 12px/#9CA3AF */
  color: var(--haven-text-muted);
}

.energy-card__chart {
  margin-top: auto;
  padding-top: 16px;
}

.energy-card__bars {
  display: flex;
  align-items: flex-end;
  justify-content: center;
  gap: 6px; /* ТЗ 3.6: зазор 6px */
  height: 64px; /* ТЗ 3.6: максимум 64px */
}

.energy-card__bar {
  width: 8px; /* ТЗ 3.6: ширина 8px */
  border-radius: 4px;
  background: var(--haven-gray); /* ТЗ 1: off/неактуальные часы — серый */
}

/* Высоты столбиков по позиции (без inline-стилей, ТЗ 9) */
.energy-card__bars > :nth-child(1) { height: 14px; }
.energy-card__bars > :nth-child(2) { height: 22px; }
.energy-card__bars > :nth-child(3) { height: 30px; }
.energy-card__bars > :nth-child(4) { height: 26px; }
.energy-card__bars > :nth-child(5) { height: 38px; }
.energy-card__bars > :nth-child(6) { height: 48px; }
.energy-card__bars > :nth-child(7) { height: 64px; }
.energy-card__bars > :nth-child(8) { height: 44px; }
.energy-card__bars > :nth-child(9) { height: 36px; }
.energy-card__bars > :nth-child(10) { height: 42px; }
.energy-card__bars > :nth-child(11) { height: 30px; }
.energy-card__bars > :nth-child(12) { height: 24px; }
.energy-card__bars > :nth-child(13) { height: 18px; }
.energy-card__bars > :nth-child(14) { height: 10px; }

/* ТЗ 3.6: текущий час 14:00 — синий столбик (7-й, 08:00 + 6) */
.energy-card__bars > :nth-child(7) {
  background: var(--haven-blue);
}

.energy-card__axis {
  display: flex;
  justify-content: space-between;
  margin-top: 8px;
  font-size: 10px; /* ТЗ 3.6: подписи 10px */
  color: var(--haven-text-muted);
}

.energy-card__footnote {
  margin-top: 12px;
  font-size: 12px; /* ТЗ 3.6: 12px/#9CA3AF */
  color: var(--haven-text-muted);
}
</style>
