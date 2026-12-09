<script setup>
/**
 * Карточка Airflow (ТЗ 3.3):
 * - заголовок «Airflow», подсказка «Fresh air, quietly», точка синяя;
 * - многопозиционный дайл: «MED» / «FAN SPEED», метки OFF/LOW/MED/HIGH;
 * - ниже: «● Auto · Medium» (13px, точка синяя);
 * - ниже: строка «Power» (13px) + тумблер в положении ON (ТЗ 3.3).
 * Текст «Auto · Medium» выводится реактивно из позиции дайла
 * (при MED даёт дословный текст ТЗ п. 6).
 */
import { computed, ref } from 'vue'
import BaseCard from './BaseCard.vue'
import MultiStateDial from './MultiStateDial.vue'
import ToggleSwitch from './ToggleSwitch.vue'

const fan = ref('MED') // ТЗ 3.3: значение «MED»
const power = ref(true) // ТЗ 3.3: тумблер Power в положении ON

/** «MED» → «Medium», «LOW» → «Low»… (для MED — дословный текст ТЗ) */
const autoLabel = computed(() => {
  const value = fan.value
  return value === 'OFF' ? 'Off' : value.charAt(0) + value.slice(1).toLowerCase()
})
</script>

<template>
  <BaseCard title="Airflow" hint="Fresh air, quietly" class="airflow-card">
    <template #aside>
      <!-- ТЗ 3.3: точка синяя (working, ТЗ 1) -->
      <span class="airflow-card__dot" aria-hidden="true"></span>
    </template>

    <!-- ТЗ 3.3: дайл «MED» / «FAN SPEED» + метки под ним -->
    <div class="airflow-card__dial">
      <MultiStateDial v-model="fan" />
    </div>

    <!-- ТЗ 3.3: «● Auto · Medium» 13px -->
    <p class="airflow-card__auto">
      <span class="airflow-card__auto-dot" aria-hidden="true"></span>
      Auto · {{ autoLabel }}
    </p>

    <!-- ТЗ 3.3: строка «Power» + тумблер ON -->
    <div class="airflow-card__power">
      <span class="airflow-card__power-label">Power</span>
      <ToggleSwitch v-model="power" label="Power" />
    </div>
  </BaseCard>
</template>

<style scoped>
/* ТЗ 2.1: крупные карточки ~460px высотой */
.airflow-card {
  min-height: 460px;
}

.airflow-card__dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--haven-blue);
}

.airflow-card__dial {
  display: flex;
  justify-content: center;
  margin-top: 20px;
}

.airflow-card__auto {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: auto;
  font-size: 13px; /* ТЗ 3.3: 13px */
  color: var(--haven-text);
}

.airflow-card__auto-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--haven-blue); /* ТЗ 3.3: точка синяя */
}

.airflow-card__power {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-top: 16px;
  padding-top: 16px;
}

.airflow-card__power-label {
  font-size: 13px; /* ТЗ 3.3: «Power» 13px */
  color: var(--haven-text);
}
</style>
