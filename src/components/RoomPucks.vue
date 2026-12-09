<script setup>
/**
 * Ряд кнопок-комнат (ТЗ п. 2.2 «Puck-кнопка комнаты»):
 * - круг: Desktop 72px, Tablet 64px, Mobile 56px, радиус 50%,
 *   выпуклая неоморфная тень (ТЗ 1: shadow-raised);
 * - активная (Living room): иконка дома синяя; неактивные: иконка #9CA3AF;
 * - подпись под кнопкой 12px (активная — 600);
 * - Mobile: горизонтальный скролл (ТЗ 2.3).
 * Комнаты дословно из ТЗ п. 6: Living room, Kitchen, Bedroom, Workspace, All rooms.
 * Состояние — v-model (ТЗ 9: defineProps + defineEmits).
 */
import { ROOMS, useHavenState } from '@/composables/useHavenState.js'
import AppIcon from './AppIcon.vue'

const { activeRoom, selectRoom } = useHavenState()

function onSelect(room) {
  selectRoom(room)
}
</script>

<template>
  <div class="pucks" role="group" aria-label="Rooms">
    <button
      v-for="room in ROOMS"
      :key="room"
      type="button"
      class="puck"
      :class="{ 'puck--active': room === activeRoom }"
      :aria-pressed="room === activeRoom"
      @click="onSelect(room)"
    >
      <span class="puck__circle">
        <AppIcon :name="'home'" :size="24" class="puck__icon" />
      </span>
      <span class="puck__label">{{ room }}</span>
    </button>
  </div>
</template>

<style scoped>
.pucks {
  display: flex;
  gap: 16px;
  overflow-x: auto; /* ТЗ 2.3: на Mobile — горизонтальный скролл */
  scrollbar-width: none;
  padding: 4px 0;
}

.pucks::-webkit-scrollbar {
  display: none;
}

.puck {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
  border: none;
  background: transparent;
  font-family: inherit;
  cursor: pointer;
  transition: transform var(--duration) var(--ease);
}

.puck:active .puck__circle {
  /* ТЗ 4: pressed — вдавленное состояние */
  box-shadow: var(--shadow-pressed);
}

/* ТЗ 2.2: круг 56px (Mobile), выпуклая неоморфная тень */
.puck__circle {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 56px;
  height: 56px;
  border-radius: 50%;
  background: var(--haven-surface);
  box-shadow: var(--shadow-raised), var(--shadow-highlight);
  transition: box-shadow var(--duration) var(--ease);
}

.puck__icon {
  color: var(--haven-text-muted); /* ТЗ 2.2: неактивная иконка #9CA3AF */
}

/* Активная комната: иконка дома синяя (ТЗ 2.2), круг вдавлен — как при нажатии */
.puck--active .puck__icon {
  color: var(--haven-blue);
}

.puck--active .puck__circle {
  box-shadow: var(--shadow-pressed);
}

/* ТЗ 4: hover — цветовой намёк на подписи */
.puck:hover .puck__label {
  color: var(--haven-text);
}

.puck__label {
  font-size: 12px; /* ТЗ 2.2: подпись 12px */
  color: var(--haven-text-muted);
  white-space: nowrap;
}

.puck--active .puck__label {
  font-weight: 600; /* ТЗ 2.2: активная подпись 600 */
  color: var(--haven-text);
}

@media (min-width: 768px) {
  /* ТЗ 2.2: Tablet — круг 64px */
  .puck__circle {
    width: 64px;
    height: 64px;
  }
}

@media (min-width: 1024px) {
  /* ТЗ 2.2: Desktop — круг 72px */
  .puck__circle {
    width: 72px;
    height: 72px;
  }
}
</style>
