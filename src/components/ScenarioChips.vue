<script setup>
/**
 * Чипы-сценарии (ТЗ п. 2.2):
 * - высота чипа 44px, радиус 22px (Desktop/Tablet);
 * - активный — белая пилюля с неоморфной тенью;
 * - на Mobile — горизонтальный скролл, высота чипа 36px;
 * - тексты: «At home», «Away mode», «Good night» (ТЗ 2.2, п. 6).
 * Активное состояние читается/меняется через useHavenState (реактивно, ТЗ 9).
 */
import { SCENARIOS, useHavenState } from '@/composables/useHavenState.js'

const { activeScenario, selectScenario } = useHavenState()

function onSelect(name) {
  selectScenario(name)
}
</script>

<template>
  <div class="chips" role="group" aria-label="Scenarios">
    <button
      v-for="scenario in SCENARIOS"
      :key="scenario"
      type="button"
      class="chip"
      :class="{ 'chip--active': scenario === activeScenario }"
      :aria-pressed="scenario === activeScenario"
      @click="onSelect(scenario)"
    >
      {{ scenario }}
    </button>
  </div>
</template>

<style scoped>
.chips {
  display: flex;
  gap: 12px;
  overflow-x: auto; /* ТЗ 2.3: чипы на Mobile — горизонтальный скролл */
  scrollbar-width: none;
  padding: 4px 0;
}

.chips::-webkit-scrollbar {
  display: none;
}

.chip {
  flex-shrink: 0;
  height: 44px; /* ТЗ 2.2: высота чипа 44px */
  padding: 0 20px;
  border: none;
  border-radius: 22px; /* ТЗ 2.2: радиус 22px */
  background: transparent;
  font-family: inherit;
  font-size: 14px;
  color: var(--haven-text-muted);
  cursor: pointer;
  white-space: nowrap;
  transition:
    background var(--duration) var(--ease),
    color var(--duration) var(--ease),
    box-shadow var(--duration) var(--ease);
}

/* ТЗ 4: hover — слегка приподнят (объём снаружи) + цветовой намёк */
.chip:hover {
  color: var(--haven-text);
  box-shadow: var(--shadow-raised);
}

/* ТЗ 4: pressed — чип вдавлен (внутренняя тень), даже если он активный */
.chip:active {
  color: var(--haven-text);
  box-shadow: var(--shadow-pressed);
}

/* Активный чип: белая пилюля, выглядит вдавленным — как при нажатии */
.chip--active {
  background: var(--haven-surface);
  color: var(--haven-text);
  font-weight: 600;
  box-shadow: var(--shadow-pressed);
}

/* Выбранный чип не «выпирает» при hover — только цветовой намёк текста */
.chip--active:hover {
  box-shadow: var(--shadow-pressed);
}

/* Нажатие выбранного чипа остаётся вдавленным */
.chip--active:active {
  box-shadow: var(--shadow-pressed);
}

@media (max-width: 767.98px) {
  /* ТЗ 2.3: на Mobile чип 36px высотой */
  .chip {
    height: 36px;
    padding: 0 16px;
    font-size: 13px;
    border-radius: 18px;
  }
}
</style>
