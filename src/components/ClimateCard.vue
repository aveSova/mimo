<script setup>
/**
 * Карточка Climate (ТЗ 3.1):
 * - заголовок «Climate», подсказка «Cooling to your comfort» (12px/#9CA3AF),
 *   точка синяя в углу;
 * - «Living room» (14px/600), термостат-крутилка «22°» / «TARGET TEMP»;
 * - сегмент Off | Heat | Cool: белая пилюля радиус 22px, высота 40px,
 *   каждая позиция ~64px; активная «Cool» — синий текст 13px/600,
 *   остальные #9CA3AF (ТЗ 3.1);
 * - строка «Auto fan» (иконка вентилятора + 13px) и мини-дуга 48px (ТЗ 3.1).
 * Состояние реактивно (ТЗ 9), тексты дословно из ТЗ п. 6.
 */
import { ref } from 'vue'
import BaseCard from './BaseCard.vue'
import ThermostatKnob from './ThermostatKnob.vue'
import ArcSlider from './ArcSlider.vue'
import AppIcon from './AppIcon.vue'

const MODES = ['Off', 'Heat', 'Cool']

const temperature = ref(22) // ТЗ 3.1: значение «22°»
const mode = ref('Cool') // ТЗ 3.1: активная позиция «Cool»
const fan = ref(50)
</script>

<template>
  <BaseCard title="Climate" hint="Cooling to your comfort" class="climate-card">
    <template #aside>
      <!-- ТЗ 3.1: точка синяя в углу (cooling — working, ТЗ 1) -->
      <span class="climate-card__dot" aria-hidden="true"></span>
    </template>

    <!-- ТЗ 3.1: подпись «Living room» 14px/600 -->
    <span class="climate-card__room">Living room</span>

    <div class="climate-card__knob">
      <ThermostatKnob v-model="temperature" />
    </div>

    <!-- ТЗ 3.1: сегмент-переключатель Off | Heat | Cool -->
    <div class="climate-card__modes" role="group" aria-label="Climate mode">
      <button
        v-for="option in MODES"
        :key="option"
        type="button"
        class="climate-card__mode"
        :class="{ 'climate-card__mode--active': option === mode }"
        :aria-pressed="option === mode"
        @click="mode = option"
      >
        {{ option }}
      </button>
    </div>

    <!-- ТЗ 3.1: строка «Auto fan» + мини-дуга 48px -->
    <div class="climate-card__fan">
      <span class="climate-card__fan-label">
        <AppIcon :name="'fan'" :size="16" />
        Auto fan
      </span>
      <ArcSlider v-model="fan" mini aria-label="Auto fan" />
    </div>
  </BaseCard>
</template>

<style scoped>
/* ТЗ 2.1: крупные карточки ~460px высотой */
.climate-card {
  min-height: 460px;
}

.climate-card__dot {
  width: 8px; /* ТЗ п. 3: точка-статус 8px */
  height: 8px;
  border-radius: 50%;
  background: var(--haven-blue);
}

.climate-card__room {
  margin-top: 12px;
  font-size: 14px; /* ТЗ 3.1: «Living room» 14px/600 */
  font-weight: 600;
  color: var(--haven-text);
}

.climate-card__knob {
  display: flex;
  justify-content: center;
  margin-top: 16px;
}

/* ТЗ 3.1: контейнер-пилюля белая, радиус 22px, высота 40px */
.climate-card__modes {
  display: flex;
  gap: 4px;
  height: 40px;
  margin-top: 20px;
  padding: 4px;
  border-radius: 22px;
  background: var(--haven-surface);
  box-shadow:
    var(--shadow-raised),
    var(--shadow-highlight);
}

/* ТЗ 3.1: каждая позиция ~64px */
.climate-card__mode {
  flex: 1;
  border: none;
  border-radius: 18px;
  background: transparent;
  font-family: inherit;
  font-size: 13px; /* ТЗ 3.1: 13px */
  color: var(--haven-text-muted); /* остальные #9CA3AF */
  cursor: pointer;
  transition:
    color var(--duration) var(--ease),
    box-shadow var(--duration) var(--ease);
}

/* ТЗ 4: hover — только цветовой намёк */
.climate-card__mode:hover {
  color: var(--haven-text);
}

/* ТЗ 3.1: активная «Cool» — синий текст 13px/600, вдавлена как выбранная */
.climate-card__mode--active {
  color: var(--haven-blue);
  font-weight: 600;
  box-shadow: var(--shadow-pressed);
}

.climate-card__mode--active:hover {
  color: var(--haven-blue);
}

.climate-card__mode:focus-visible {
  outline: 2px solid var(--haven-blue);
  outline-offset: -2px;
}

.climate-card__fan {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-top: auto;
  padding-top: 20px;
}

.climate-card__fan-label {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 13px; /* ТЗ 3.1: «Auto fan» 13px */
  color: var(--haven-text);
}
</style>
