<template>
  <header class="player-header" :style="{ '--player-color': player.color }">
    <div class="header-info">
      <span class="round-label">Rodada {{ round }} de {{ TOTAL_ROUNDS }}</span>
      <strong class="player-name">{{ player.name }}</strong>
      <span class="turn-hint">Selecione a categoria que caiu nos dados</span>
    </div>
    <slot name="actions" />
  </header>
</template>

<script setup>
import { TOTAL_ROUNDS } from '@/constants/game'

defineProps({
  player: { type: Object, required: true },
  round:  { type: Number, required: true },
})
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
  gap: 2px;
}

.round-label {
  font-size: 0.7rem;
  text-transform: uppercase;
  letter-spacing: 1.5px;
  color: var(--color-muted);
}

.player-name {
  font-size: 1.5rem;
  font-weight: 800;
  color: var(--player-color, var(--color-accent));
  line-height: 1.1;
}

.turn-hint {
  font-size: 0.8rem;
  color: var(--color-muted);
  margin-top: 2px;
}
</style>
