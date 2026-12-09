<script setup>
/**
 * Карточка Media (ТЗ 3.5):
 * - заголовок «Media», иконка динамика синяя в углу;
 * - по центру: «Evening acoustic» (14px/600), «Living room speaker» (12px/#9CA3AF),
 *   volume-крутилка со значением «42» и подписью «VOLUME» (интерактивная,
 *   см. VolumeKnob.vue);
 * - внизу: «⏸ Playing · 42% volume» (12px, иконка паузы) — значение громкости
 *   выводится реактивно; при 42 текст дословно совпадает с ТЗ п. 6.
 */
import { ref } from 'vue'
import BaseCard from './BaseCard.vue'
import VolumeKnob from './VolumeKnob.vue'
import AppIcon from './AppIcon.vue'

const volume = ref(42) // ТЗ 3.5: значение «42»
</script>

<template>
  <BaseCard title="Media" class="media-card">
    <template #aside>
      <!-- ТЗ 3.5: иконка динамика синяя в углу (working — ТЗ 1) -->
      <AppIcon :name="'speaker'" :size="20" class="media-card__icon" />
    </template>

    <div class="media-card__track">
      <span class="media-card__track-title">Evening acoustic</span>
      <span class="media-card__track-source">Living room speaker</span>
    </div>

    <!-- ТЗ 3.5: volume-крутилка «42» + подпись «VOLUME» (интерактивная) -->
    <div class="media-card__knob">
      <VolumeKnob v-model="volume" />
    </div>

    <p class="media-card__state">
      <AppIcon :name="'pause'" :size="12" class="media-card__state-icon" />
      Playing · {{ volume }}% volume
    </p>
  </BaseCard>
</template>

<style scoped>
/* ТЗ 2.1: карточки Media/Energy/лампы ~300px высотой */
.media-card {
  min-height: 300px;
}

.media-card__icon {
  color: var(--haven-blue); /* ТЗ 3.5: иконка динамика синяя */
}

.media-card__track {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 2px;
  margin-top: 16px;
}

.media-card__track-title {
  font-size: 14px; /* ТЗ 3.5: «Evening acoustic» 14px/600 */
  font-weight: 600;
  color: var(--haven-text);
}

.media-card__track-source {
  font-size: 12px; /* ТЗ 3.5: «Living room speaker» 12px/#9CA3AF */
  color: var(--haven-text-muted);
}

/* ТЗ 3.5: крутилка по центру карточки (сама крутилка — в VolumeKnob) */
.media-card__knob {
  display: flex;
  justify-content: center;
  margin: 16px auto;
}

.media-card__state {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  margin-top: auto;
  font-size: 12px; /* ТЗ 3.5: «Playing · 42% volume» 12px */
  color: var(--haven-text);
}

.media-card__state-icon {
  color: var(--haven-blue); /* активность — working, ТЗ 1 */
}
</style>
