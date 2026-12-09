<script setup>
/**
 * Базовая карточка (ТЗ п. 3 «Общий вид карточки»):
 * - белый фон, радиус 24px, паддинг 20px;
 * - заголовок 17px/600 (ТЗ 1), подсказка 12px/400/#9CA3AF (ТЗ 1);
 * - в правом верхнем углу — слот под цветную точку-статус (8px) или иконку.
 * Используется всеми карточками ТЗ 3.1–3.8 (шаблонный метод: содержимое
 * задаётся слотами, раскладка — общей).
 */
defineProps({
  /** Заголовок карточки (Climate, Lighting…) — ТЗ 1: 17px/600 */
  title: { type: String, required: true },
  /** Подсказка под заголовком (12px/#9CA3AF), необязательно */
  hint: { type: String, default: '' },
})
</script>

<template>
  <article class="base-card">
    <header class="base-card__head">
      <div class="base-card__heading">
        <h3 class="base-card__title">{{ title }}</h3>
        <p v-if="hint" class="base-card__hint">{{ hint }}</p>
      </div>
      <!-- ТЗ п. 3: точка-статус или иконка в правом верхнем углу -->
      <div class="base-card__aside">
        <slot name="aside" />
      </div>
    </header>

    <div class="base-card__body">
      <slot />
    </div>
  </article>
</template>

<style scoped>
.base-card {
  display: flex;
  flex-direction: column;
  background: var(--haven-surface); /* ТЗ п. 3: белый фон */
  border-radius: var(--radius-card); /* ТЗ п. 3: радиус 24px */
  padding: var(--pad-card); /* ТЗ п. 3: паддинг 20px */
  box-shadow:
    var(--shadow-raised),
    var(--shadow-highlight);
}

.base-card__head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
}

.base-card__title {
  font-size: 17px; /* ТЗ 1: заголовок карточки 17px/600 */
  font-weight: 600;
  color: var(--haven-text);
}

.base-card__hint {
  margin-top: 2px;
  font-size: 12px; /* ТЗ 1: подсказка 12px/400 */
  font-weight: 400;
  color: var(--haven-text-muted);
}

.base-card__aside {
  display: flex;
  align-items: center;
  flex-shrink: 0;
}

.base-card__body {
  flex: 1;
  display: flex;
  flex-direction: column;
}
</style>
