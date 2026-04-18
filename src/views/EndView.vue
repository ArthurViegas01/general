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

    <!-- Opção 1: Revanche com os mesmos jogadores -->
    <section class="rematch-section">
      <p class="section-label">Jogar de novo?</p>

      <div class="rematch-players">
        <div
          v-for="(p, i) in rematchPlayers"
          :key="i"
          class="rematch-row"
        >
          <span class="rematch-dot" :style="{ background: p.color }" />
          <span class="rematch-name">{{ p.name }}</span>
          <button
            class="btn-remove"
            :disabled="rematchPlayers.length <= 2"
            :title="rematchPlayers.length <= 2 ? 'Mínimo 2 jogadores' : 'Remover'"
            @click="removeRematchPlayer(i)"
          >×</button>
        </div>
      </div>

      <button class="btn btn-primary" @click="handleRematch">
        🔄 Revanche com esses jogadores
      </button>
    </section>

    <!-- Opção 2: Novo jogo / Menu -->
    <footer class="end-footer">
      <RouterLink to="/setup" class="btn btn-outline">👥 Novo jogo (outros jogadores)</RouterLink>
      <RouterLink to="/"      class="btn btn-ghost">🏠 Menu Principal</RouterLink>
    </footer>

  </main>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import { useGameStore } from '@/stores/game'

const router = useRouter()
const store  = useGameStore()

const ranking = computed(() => store.getRanking())
const winner  = computed(() => ranking.value[0] ?? { name: '—', color: '#fff', total: 0 })
const medals  = ['🥇', '🥈', '🥉']

// Captura os jogadores antes de limpar o storage (store ainda está populado)
const rematchPlayers = ref(store.players.map(p => ({ name: p.name, color: p.color })))

function removeRematchPlayer(idx) {
  if (rematchPlayers.value.length <= 2) return
  rematchPlayers.value.splice(idx, 1)
}

function handleRematch() {
  store.rematchGame(rematchPlayers.value)
  router.push('/game')
}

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

/* ── Revanche ─────────────────────────────────────────────────────────────── */
.rematch-section {
  background: var(--color-surface);
  border-radius: var(--radius);
  padding: 18px 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.section-label {
  font-size: 0.72rem;
  text-transform: uppercase;
  letter-spacing: 1.5px;
  color: var(--color-muted);
  font-weight: 600;
}

.rematch-players {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.rematch-row {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 10px;
  background: var(--color-surface2);
  border-radius: 8px;
}

.rematch-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  flex-shrink: 0;
}

.rematch-name {
  flex: 1;
  font-size: 0.95rem;
  font-weight: 600;
}

.btn-remove {
  background: none;
  border: none;
  color: var(--color-muted);
  font-size: 1.2rem;
  cursor: pointer;
  padding: 2px 6px;
  line-height: 1;
  transition: color 0.15s;
}
.btn-remove:not(:disabled):active { color: var(--color-accent); }
.btn-remove:disabled               { opacity: 0.25; cursor: default; }

/* ── Footer ───────────────────────────────────────────────────────────────── */
.end-footer {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
</style>
