<script setup>
/**
 * Карточка Security (ТЗ 3.4):
 * - заголовок «Security», подсказка «Front door · Home mode», точка жёлтая
 *   (standby — ТЗ 1);
 * - lock widget: кольцо жёлтое (Standby), «Standby», «Drag 90° to unlock»;
 * - строка «✓ All sensors clear» (13px, иконка щита);
 * - строка «Press and turn to unlock» (12px/#9CA3AF);
 * - кнопка «Arm home»: белая пилюля с иконкой питания, ~140px (ТЗ 3.4, 4.7).
 * Нажатие «Arm home» переводит замок в Locked (реактивно, ТЗ 9).
 */
import { ref } from 'vue'
import BaseCard from './BaseCard.vue'
import LockWidget from './LockWidget.vue'
import PillButton from './PillButton.vue'
import AppIcon from './AppIcon.vue'

/** ТЗ 3.4: начальное состояние — Standby (жёлтое кольцо) */
const lockState = ref('standby')

function armHome() {
  lockState.value = 'locked'
}
</script>

<template>
  <BaseCard title="Security" hint="Front door · Home mode" class="security-card">
    <template #aside>
      <!-- Индикация состояния в правом верхнем углу (ТЗ п. 3):
           standby/unlocked — жёлтая, locked — красная (цвет состояния) -->
      <span
        class="security-card__dot"
        :class="{ 'security-card__dot--locked': lockState === 'locked' }"
        aria-hidden="true"
      ></span>
    </template>

    <!-- ТЗ 3.4: lock widget -->
    <div class="security-card__lock">
      <LockWidget v-model="lockState" />
    </div>

    <!-- ТЗ 3.4: «✓ All sensors clear» 13px, иконка щита -->
    <p class="security-card__sensors">
      <AppIcon :name="'shield'" :size="14" />
      All sensors clear
    </p>

    <!-- ТЗ 3.4: подсказка 12px/#9CA3AF -->
    <p class="security-card__note">Press and turn to unlock</p>

    <!-- ТЗ 3.4/4.7: кнопка «Arm home» -->
    <div class="security-card__action">
      <PillButton label="Arm home" @click="armHome" />
    </div>
  </BaseCard>
</template>

<style scoped>
/* ТЗ 2.1: крупные карточки ~460px высотой */
.security-card {
  min-height: 460px;
}

.security-card__dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--haven-yellow); /* standby/unlocked — жёлтая (ТЗ 1) */
  transition: background-color var(--duration) var(--ease);
}

.security-card__dot--locked {
  background: var(--haven-red); /* locked — красная (ТЗ 1: red = locked) */
}

.security-card__lock {
  display: flex;
  justify-content: center;
  margin-top: 16px;
}

.security-card__sensors {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  margin-top: auto;
  font-size: 13px; /* ТЗ 3.4: 13px */
  color: var(--haven-text);
}

.security-card__note {
  margin-top: 6px;
  font-size: 12px; /* ТЗ 3.4: 12px/#9CA3AF */
  color: var(--haven-text-muted);
}

.security-card__action {
  display: flex;
  justify-content: center;
  margin-top: 16px;
}
</style>
