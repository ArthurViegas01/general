<template>
  <header class="player-header" :style="{ '--player-color': player.color }">
    <div class="header-info">
      <div class="header-top">
        <span class="round-label">Rodada {{ round }} de {{ TOTAL_ROUNDS }}</span>
        <span class="progress-label">{{ filled }}/{{ TOTAL_CATS }} categorias</span>
      </div>
      <strong class="player-name">{{ player.name }}</strong>
      <div class="progress-bar" aria-hidden="true">
        <div class="progress-fill" :style="{ width: progressPct + '%' }" />
      </div>
    </div>
    <slot name="actions" />
  </header>
</template>

<script setup>
import { computed } from 'vue'
import { TOTAL_ROUNDS, CATEGORIES } from '@/constants/game'

const TOTAL_CATS = CATEGORIES.length

const props = defineProps({
  player: { type: Object, required: true },
  round:  { type: Number, required: true },
})

const filled      = computed(() => Object.keys(props.player.scores).length)
const progressPct = computed(() => Math.round((filled.value / TOTAL_CATS) * 100))
</script>

<style scoped>
.player-header {
  background: var(--color-surface);
  border-left: 4px solid var(--player-color, var(--color-accent));
  border-radius: var(--radius);
  padding: 14px 16px;
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
}
.header-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
}
.header-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.round-label,
.progress-label {
  font-size: 0.68rem;
  text-transform: uppercase;
  letter-spacing: 1.2px;
  color: var(--color-muted);
}
.player-name {
  font-size: 1.5rem;
  font-weight: 800;
  color: var(--player-color, var(--color-accent));
  line-height: 1.1;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.progress-bar {
  height: 3px;
  background: var(--color-border);
  border-radius: 2px;
  overflow: hidden;
  margin-top: 2px;
}
.progress-fill {
  height: 100%;
  background: var(--player-color, var(--color-accent));
  border-radius: 2px;
  transition: width 0.4s ease;
}
</style>
