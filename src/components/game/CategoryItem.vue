<template>
  <div class="cat-item" :class="itemClass" @click="handleClick">
    <span class="cat-name">{{ category.name }}</span>

    <template v-if="entry !== undefined">
      <span v-if="entry.crossed"      class="badge badge--cross">X</span>
      <span v-else-if="entry.doubled" class="badge badge--gold">&#11088; {{ entry.final }}</span>
      <span v-else                    class="badge badge--green">&#10003; {{ entry.final }}</span>
    </template>

    <template v-else>
      <span class="hint-pts">{{ maxLabel }}</span>
      <span class="arrow" aria-hidden="true">&#8250;</span>
    </template>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  category: { type: Object, required: true },
  entry:    { type: Object, default: undefined },
})
const emit = defineEmits(['select'])

const maxLabel = computed(() =>
  props.category.type === 'num'
    ? 'max ' + (props.category.val * 5) + ' pts'
    : props.category.basePts + ' pts'
)

const itemClass = computed(() =>
  props.entry !== undefined ? 'cat-item--done' : 'cat-item--available'
)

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
  padding: 12px 14px;
  background: var(--color-surface);
  border-radius: 10px;
  border: 1.5px solid transparent;
  transition: border-color 0.15s, background 0.15s, opacity 0.15s;
  cursor: default;
  margin-bottom: 5px;
}
.cat-item--available {
  border-color: var(--color-border);
  cursor: pointer;
}
.cat-item--available:active {
  background: var(--color-surface2);
  border-color: var(--color-accent);
}
.cat-item--done {
  background: var(--color-surface2);
  opacity: 0.55;
}
.cat-name { flex: 1; font-size: 0.92rem; }
.hint-pts { font-size: 0.78rem; color: var(--color-muted); }
.arrow { font-size: 1.2rem; color: var(--color-muted); line-height: 1; }
.badge {
  font-weight: 700;
  font-size: 0.85rem;
  padding: 3px 9px;
  border-radius: 20px;
  white-space: nowrap;
}
.badge--green { background: #3ec97a26; color: var(--color-green); }
.badge--gold  { background: #f5c51826; color: var(--color-gold); }
.badge--cross { background: #e8445a1e; color: var(--color-accent); }
</style>
