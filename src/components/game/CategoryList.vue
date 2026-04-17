<template>
  <section class="category-list" aria-label="Categorias de pontuação">
    <h2 class="list-label">Categorias</h2>

    <div class="group">
      <p class="group-title">Numéricas</p>
      <CategoryItem
        v-for="cat in numericCats"
        :key="cat.id"
        :category="cat"
        :entry="player.scores[cat.id]"
        @select="$emit('select', $event)"
      />
    </div>

    <div class="group">
      <p class="group-title">Especiais</p>
      <CategoryItem
        v-for="cat in specialCats"
        :key="cat.id"
        :category="cat"
        :entry="player.scores[cat.id]"
        @select="$emit('select', $event)"
      />
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import { CATEGORIES } from '@/constants/game'
import CategoryItem from './CategoryItem.vue'

defineProps({
  player: { type: Object, required: true },
})

defineEmits(['select'])

const numericCats = computed(() => CATEGORIES.filter(c => c.type === 'num'))
const specialCats = computed(() => CATEGORIES.filter(c => c.type === 'spe'))
</script>

<style scoped>
.category-list { padding: 4px 0; }

.list-label {
  font-size: 0.7rem;
  text-transform: uppercase;
  letter-spacing: 1.5px;
  color: var(--color-muted);
  margin-bottom: 12px;
  font-weight: 600;
}

.group        { margin-bottom: 16px; }
.group:last-child { margin-bottom: 0; }

.group-title {
  font-size: 0.72rem;
  text-transform: uppercase;
  letter-spacing: 1px;
  color: var(--color-muted);
  padding: 0 2px 6px;
  border-bottom: 1px solid var(--color-border);
  margin-bottom: 6px;
}

.group :deep(.cat-item) + :deep(.cat-item) {
  margin-top: 5px;
}
</style>
