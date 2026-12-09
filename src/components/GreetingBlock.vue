<script setup>
/**
 * Блок приветствия (ТЗ п. 2.2, раздел 1 «Типографика»):
 * - «Good evening, Alex.»: 32px/700 Desktop, 28px Tablet, 26px Mobile;
 * - «Your home, just how you like it.»: 14px/400/#9CA3AF.
 * Тексты — дословно из ТЗ п. 6.
 */
</script>

<template>
  <header class="greeting">
    <h1 class="greeting__title">Good evening, Alex.</h1>
    <p class="greeting__subtitle">Your home, just how you like it.</p>
  </header>
</template>

<style scoped>
.greeting {
  margin-bottom: 24px;
}

.greeting__title {
  font-size: 26px; /* ТЗ 1: Mobile 26px */
  font-weight: 700;
  line-height: 1.2;
  color: var(--haven-text);
}

.greeting__subtitle {
  margin-top: 4px;
  font-size: 14px; /* ТЗ 1: 14px/400 */
  font-weight: 400;
  color: var(--haven-text-muted);
}

@media (min-width: 768px) {
  .greeting__title {
    font-size: 28px; /* ТЗ 1: Tablet 28px */
  }
}

@media (min-width: 1024px) {
  .greeting__title {
    font-size: 32px; /* ТЗ 1: Desktop 32px */
  }
}
</style>
