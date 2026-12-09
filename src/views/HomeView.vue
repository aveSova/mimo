<script setup>
/**
 * Главный экран (view-компонент, ТЗ 9: view отдельно от компонентов).
 * Содержимое (ТЗ п. 2.2 + п. 3 батча B):
 * - greeting «Good evening, Alex.»;
 * - ряд puck-кнопок комнат;
 * - заголовок секции «Living room» (24px/700) + «6 devices» (13px/#9CA3AF);
 * - сетка карточек: 4 колонки Desktop / 2 Tablet / 1 Mobile (ТЗ 2.1–2.3).
 * Следующие этапы добавят сюда карточки Climate/Lighting/Airflow/Security (ТЗ 3.1–3.4).
 */
import GreetingBlock from '@/components/GreetingBlock.vue'
import RoomPucks from '@/components/RoomPucks.vue'
import ClimateCard from '@/components/ClimateCard.vue'
import LightingCard from '@/components/LightingCard.vue'
import AirflowCard from '@/components/AirflowCard.vue'
import SecurityCard from '@/components/SecurityCard.vue'
import MediaCard from '@/components/MediaCard.vue'
import EnergyCard from '@/components/EnergyCard.vue'
import DeviceCard from '@/components/DeviceCard.vue'
import { useHavenState } from '@/composables/useHavenState.js'

/** Комната и устройства — общий реактивный стейт (ТЗ 9),
 *  устройства также выключаются кнопкой «All off» в сайдбаре (ТЗ 4.8) */
const { activeRoom, floorLampOn, ambientLightOn } = useHavenState()
</script>

<template>
  <div>
    <GreetingBlock />

    <!-- Puck-кнопки комнат: горизонтальный скролл на Mobile (ТЗ 2.3) -->
    <RoomPucks class="rooms" />

    <!-- Заголовок секции: ТЗ 2.1 — «Living room» 24px/700, справа «6 devices» 13px -->
    <section class="room-section" aria-labelledby="room-heading">
      <div class="room-section__head">
        <h2 id="room-heading" class="room-section__title">{{ activeRoom }}</h2>
        <span class="room-section__meta">6 devices</span>
      </div>

      <!-- Сетка карточек ТЗ 3.1–3.8: Desktop 4 / Tablet 2 / Mobile 1 (ТЗ 2, п. 7) -->
      <div class="room-section__grid">
        <ClimateCard />
        <LightingCard />
        <AirflowCard />
        <SecurityCard />
        <MediaCard />
        <EnergyCard />
        <DeviceCard
          v-model="floorLampOn"
          name="Floor lamp"
          zone="Reading corner"
          status-text="On · 65% brightness"
        />
        <DeviceCard
          v-model="ambientLightOn"
          name="Ambient light"
          zone="Shelf lighting"
          status-text="Off · Living room"
        />
      </div>
    </section>
  </div>
</template>

<style scoped>
.rooms {
  margin-bottom: 32px; /* между секциями 32px (ТЗ 1) */
}

.room-section__head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 16px;
}

.room-section__title {
  font-size: 24px; /* ТЗ 2.1: заголовок секции 24px/700 */
  font-weight: 700;
  color: var(--haven-text);
}

.room-section__meta {
  font-size: 13px; /* ТЗ 2.1: «6 devices» 13px/#9CA3AF */
  color: var(--haven-text-muted);
}

/* Сетка: 1 колонка (Mobile), 2 (Tablet), 4 (Desktop), зазор 16/16/24 (ТЗ 2) */
.room-section__grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 16px;
  margin-top: 16px;
}

@media (min-width: 768px) {
  .room-section__grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1024px) {
  .room-section__grid {
    grid-template-columns: repeat(4, 1fr);
    gap: 24px; /* ТЗ 2.1: зазор 24px */
    margin-top: 24px;
  }
}
</style>
