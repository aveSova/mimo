<script setup>
/**
 * Карточка устройства (ТЗ 3.7 «Floor lamp», 3.8 «Ambient light»):
 * - заголовок = имя устройства, иконка лампы в углу (синяя, если включено);
 * - слева круглый значок лампы 40px (выпуклый), справа точка-статус;
 * - «Reading corner» (16px/600), «On · 65% brightness» (12px/#9CA3AF);
 * - метка «ON»/«OFF» (10px/600/uppercase) справа, OFF — #9CA3AF;
 * - внизу: «Lights on»/«Lights off» (13px) + тумблер (ТЗ 4.5).
 * Тексты статуса задаются пропсами дословно из ТЗ п. 6:
 * Floor lamp → «On · 65% brightness», Ambient light → «Off · Living room».
 * Состояние — v-model (ТЗ 9: defineProps + defineEmits).
 */
import { computed } from 'vue'
import BaseCard from './BaseCard.vue'
import AppIcon from './AppIcon.vue'
import ToggleSwitch from './ToggleSwitch.vue'

const props = defineProps({
  /** Имя устройства: «Floor lamp» / «Ambient light» (ТЗ 3.7, 3.8) */
  name: { type: String, required: true },
  /** Локация: «Reading corner» / «Shelf lighting» (ТЗ п. 6) */
  zone: { type: String, required: true },
  /** Строки статуса из ТЗ п. 6 */
  statusText: { type: String, required: true },
  /** Включено ли устройство (v-model) */
  modelValue: { type: Boolean, default: false },
})

const emit = defineEmits(['update:modelValue'])

/** Метка состояния «ON»/«OFF» (ТЗ 3.7/3.8) */
const stateLabel = computed(() => (props.modelValue ? 'ON' : 'OFF'))

/** Подпись под тумблером (ТЗ п. 6: «Lights on» / «Lights off» */
const controlLabel = computed(() => (props.modelValue ? 'Lights on' : 'Lights off'))
</script>

<template>
  <BaseCard :title="props.name" class="device-card">
    <template #aside>
      <!-- ТЗ 3.7: иконка лампы в углу, синяя если включено (working — ТЗ 1) -->
      <AppIcon
        :name="'bulb'"
        :size="20"
        class="device-card__head-icon"
        :class="{ 'device-card__head-icon--on': props.modelValue }"
      />
    </template>

    <!-- ТЗ 3.7: слева круглый значок лампы 40px, справа точка-статус -->
    <div class="device-card__top">
      <span
        class="device-card__icon"
        :class="{ 'device-card__icon--on': props.modelValue }"
      >
        <AppIcon :name="'bulb'" :size="20" />
      </span>
      <span
        class="device-card__dot"
        :class="{ 'device-card__dot--off': !props.modelValue }"
        aria-hidden="true"
      ></span>
    </div>

    <div class="device-card__info">
      <div class="device-card__texts">
        <span class="device-card__zone">{{ props.zone }}</span>
        <span class="device-card__status">{{ props.statusText }}</span>
      </div>
      <!-- Метка ON/OFF справа (ТЗ 3.7/3.8) -->
      <span
        class="device-card__state"
        :class="{ 'device-card__state--off': !props.modelValue }"
      >
        {{ stateLabel }}
      </span>
    </div>

    <!-- ТЗ 3.7/3.8: строка «Lights on/off» + тумблер -->
    <div class="device-card__control">
      <span class="device-card__control-label">{{ controlLabel }}</span>
      <ToggleSwitch
        :model-value="props.modelValue"
        :label="`Toggle ${props.name}`"
        @update:model-value="emit('update:modelValue', $event)"
      />
    </div>
  </BaseCard>
</template>

<style scoped>
/* ТЗ 2.1: карточки Media/Energy/лампы ~300px высотой */
.device-card {
  min-height: 300px;
}

.device-card__head-icon {
  color: var(--haven-gray); /* выключено — серый (ТЗ 1) */
}

.device-card__head-icon--on {
  color: var(--haven-blue); /* ТЗ 3.7: синяя, если включено */
}

.device-card__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 16px;
}

/* ТЗ 3.7: круглый значок лампы 40px, выпуклый */
.device-card__icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: var(--haven-surface);
  color: var(--haven-text-muted);
  box-shadow:
    var(--shadow-raised),
    var(--shadow-highlight);
}

.device-card__icon--on {
  color: var(--haven-blue);
}

/* ТЗ 3.7: точка-статус 8px (ТЗ п. 3), синяя = working */
.device-card__dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--haven-blue);
}

.device-card__dot--off {
  background: var(--haven-gray); /* ТЗ 1: off — серый */
}

.device-card__info {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  margin-top: 12px;
}

.device-card__texts {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.device-card__zone {
  font-size: 16px; /* ТЗ 1: заголовок внутри карточки 16px/600 */
  font-weight: 600;
  color: var(--haven-text);
}

.device-card__status {
  font-size: 12px; /* ТЗ 3.7: «On · 65% brightness» 12px/#9CA3AF */
  color: var(--haven-text-muted);
}

/* ТЗ 3.7/3.8: метка ON/OFF 10px/600/uppercase */
.device-card__state {
  font-size: 10px;
  font-weight: 600;
  text-transform: uppercase;
  color: var(--haven-text);
}

.device-card__state--off {
  color: var(--haven-text-muted); /* ТЗ 3.8: OFF — #9CA3AF */
}

.device-card__control {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-top: auto;
  padding-top: 16px;
}

.device-card__control-label {
  font-size: 13px; /* ТЗ 3.7: «Lights on» 13px */
  color: var(--haven-text);
}
</style>
