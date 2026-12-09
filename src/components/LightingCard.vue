<script setup>
/**
 * Карточка Lighting (ТЗ 3.2):
 * - заголовок «Lighting», подсказка «A little light, everywhere», точка синяя;
 * - arc-слайдер: дуга ~160px, «65%» (28px/600), «BRIGHTNESS» под ним;
 * - ниже: five-channel dimmer — 5 каналов 80/55/70/35/65,
 *   подписи Main, Desk, Wall, LED, Art (ТЗ 3.2, п. 6).
 * Состояние реактивно (ТЗ 9).
 */
import { ref } from 'vue'
import BaseCard from './BaseCard.vue'
import ArcSlider from './ArcSlider.vue'
import ChannelDimmer from './ChannelDimmer.vue'

const CHANNEL_LABELS = ['Main', 'Desk', 'Wall', 'LED', 'Art'] // ТЗ п. 6

const brightness = ref(65) // ТЗ 3.2: значение «65%»
const channels = ref([80, 55, 70, 35, 65]) // ТЗ 3.2/4.4: значения каналов
</script>

<template>
  <BaseCard title="Lighting" hint="A little light, everywhere" class="lighting-card">
    <template #aside>
      <!-- ТЗ 3.2: точка синяя (working, ТЗ 1) -->
      <span class="lighting-card__dot" aria-hidden="true"></span>
    </template>

    <!-- ТЗ 3.2: arc-слайдер ~160px с «65%» и «BRIGHTNESS» -->
    <div class="lighting-card__arc">
      <ArcSlider v-model="brightness" aria-label="Brightness" />
    </div>

    <!-- ТЗ 3.2: пятиканальный диммер -->
    <div class="lighting-card__dimmer">
      <ChannelDimmer v-model="channels" :labels="CHANNEL_LABELS" />
    </div>
  </BaseCard>
</template>

<style scoped>
/* ТЗ 2.1: крупные карточки ~460px высотой */
.lighting-card {
  min-height: 460px;
}

.lighting-card__dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--haven-blue);
}

.lighting-card__arc {
  display: flex;
  justify-content: center;
  margin-top: 16px;
}

.lighting-card__dimmer {
  margin-top: auto;
  padding-top: 24px;
}
</style>
