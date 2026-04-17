<template>
  <main class="view-end">

    <!-- Cartão do vencedor -->
    <section class="winner-card" aria-label="Vencedor">
      <div class="trophy" aria-hidden="true">🏆</div>
      <h1 :style="{ color: winner.color }">{{ winner.name }}</h1>
      <p class="winner-score">{{ winner.total }} pontos — Campeão!</p>
    </section>

    <!-- Pódio com todos os jogadores -->
    <section class="podium" aria-label="Classificação final">
      <div
        v-for="(p, i) in ranking"
        :key="p.name"
        class="podium-row"
        :class="{ 'podium-row--winner': i === 0 }"
      >
        <span class="rank-medal" aria-hidden="true">{{ medals[i] ?? (i + 1) }}</span>
        <span class="rank-name" :style="{ color: p.color }">{{ p.name }}</span>
        <span class="rank-score">{{ p.total }}</span>
      </div>
    </section>

    <!-- Ações -->
    <footer class="end-footer">
      <RouterLink to="/setup" class="btn btn-primary">🔄 Jogar Novamente</RouterLink>
      <RouterLink to="/"      class="btn btn-ghost">🏠 Menu Principal</RouterLink>
    </footer>

  </main>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import { RouterLink } from 'vue-router'
import { useGameStore } from '@/stores/game'

const store   = useGameStore()
const ranking = computed(() => store.getRanking())
const winner  = computed(() => ranking.value[0] ?? { name: '—', color: '#fff', total: 0 })
const medals  = ['🥇', '🥈', '🥉']

// Limpa o estado salvo ao exibir a tela de resultados
onMounted(() => store.clearStorage())
</script>

<style scoped>
.view-end {
  display: flex;
  flex-direction: column;
  min-height: 100dvh;
  padding: 24px 20px 36px;
  max-width: 500px;
  margin: 0 auto;
  gap: 20px;
}

/* ── Cartão do vencedor ─────────────────────────────────────────────────────── */
.winner-card {
  background: linear-gradient(135deg, var(--color-surface), var(--color-surface2));
  border: 2px solid var(--color-gold);
  border-radius: 20px;
  padding: 32px 20px;
  text-align: center;
  margin-top: 16px;
}

.trophy       { font-size: 64px; margin-bottom: 12px; }
h1            { font-size: 2rem; font-weight: 900; }
.winner-score { font-size: 1.1rem; color: var(--color-gold); margin-top: 6px; }

/* ── Pódio ────────────────────────────────────────────────────────────────── */
.podium { display: flex; flex-direction: column; gap: 8px; }

.podium-row {
  display: flex;
  align-items: center;
  gap: 12px;
  background: var(--color-surface);
  border-radius: 12px;
  padding: 12px 16px;
  border: 1.5px solid transparent;
}

.podium-row--winner { border-color: var(--color-gold); }

.rank-medal { font-size: 1.3rem; width: 28px; text-align: center; flex-shrink: 0; }
.rank-name  { flex: 1; font-weight: 700; font-size: 1rem; }
.rank-score { font-size: 1.1rem; font-weight: 800; color: var(--color-accent); }

/* ── Footer ───────────────────────────────────────────────────────────────── */
.end-footer {
  margin-top: auto;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
</style>
