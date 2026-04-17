<template>
  <div
    class="cat-item"
    :class="itemClass"
    @click="handleClick"
  >
    <span class="cat-name">{{ category.name }}</span>

    <!-- Categoria já marcada -->
    <template v-if="entry !== undefined">
      <span v-if="entry.crossed"  class="badge badge--cross">✕</span>
      <span v-else-if="entry.doubled" class="badge badge--gold">⭐ {{ entry.final }}</span>
      <span v-else                    class="badge badge--green">{{ entry.final }}</span>
    </template>

    <!-- Disponível: exibe pontuação máxima como referência -->
    <template v-else>
      <span class="hint-pts">{{ maxLabel }}</span>
      <span class="arrow" aria-hidden="true">›</span>
    </template>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  category: { type: Object, required: true },
  /** Entrada já registrada no placar. undefined = disponível. */
  entry:    { type: Object, default: undefined },
})

const emit = defineEmits(['select'])

const maxLabel = computed(() =>
  props.category.type === 'num'
    ? `máx ${props.category.val * 5} pts`
    : `${props.category.basePts} pts`
)

const itemClass = computed(() => {
  if (props.entry !== undefined) return 'cat-item--done'
  return 'cat-item--available'
})

function handleClick() {
  if (props.entry !== undefined) return
  emit('select', props.category.id)
}
</script>

<style scoped>
.cat-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 13px 14px;
  background: var(--color-surface);
  border-radius: 10px;
  border: 1.5px solid transparent;
  transition: border-color 0.15s ease, background 0.15s ease;
  cursor: default;
}

/* Categoria disponível — claramente tappable */
.cat-item--available {
  border-color: var(--color-border);
  cursor: pointer;
}
.cat-item--available:active {
  background: var(--color-surface2);
  border-color: var(--color-accent);
}

/* Categoria já marcada — esmaecida */
.cat-item--done { opacity: 0.45; }

.cat-name  { flex: 1; font-size: 0.92rem; }
.hint-pts  { font-size: 0.78rem; color: var(--color-muted); }

.arrow {
  font-size: 1.2rem;
  color: var(--color-muted);
  line-height: 1;
}

.badge             { font-weight: 700; font-size: 0.95rem; min-width: 50px; text-align: right; }
.badge--green      { color: var(--color-green); }
.badge--gold       { color: var(--color-gold); }
.badge--cross      { color: var(--color-accent); }
</style>
