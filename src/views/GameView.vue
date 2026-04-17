<template>
  <main class="view-game">

    <!-- Cabeçalho do jogador atual -->
    <PlayerHeader
      :player="store.currentPlayer"
      :round="store.round"
    >
      <template #actions>
        <button
          class="btn btn-outline btn-sm"
          aria-label="Ver placar"
          @click="showScoreboard = true"
        >📊</button>
      </template>
    </PlayerHeader>

    <!-- Placar rápido: total de cada jogador -->
    <div class="quick-scores">
      <div
        v-for="(p, i) in store.players"
        :key="p.name"
        class="quick-score-chip"
        :class="{ active: i === store.currentIndex }"
        :style="{ '--chip-color': p.color }"
      >
        <span class="chip-name">{{ p.name }}</span>
        <span class="chip-pts">{{ store.getPlayerTotal(p) }}</span>
      </div>
    </div>

    <!-- Lista de categorias -->
    <CategoryList
      :player="store.currentPlayer"
      @select="openScoringModal"
    />

    <!-- Barra inferior -->
    <div class="bottom-bar">
      <button class="btn btn-outline btn-sm" @click="showScoreboard = true">
        📊 Placar completo
      </button>
      <button class="btn btn-outline btn-sm btn-danger" @click="handleAbandon">
        ✕ Sair
      </button>
    </div>

    <!-- Modal de pontuação (desliza de baixo) -->
    <ScoringModal
      :category="selectedCategory"
      :is-open="!!selectedCategory"
      @score="handleScore"
      @mark-x="handleMarkX"
      @close="selectedCategory = null"
    />

    <!-- Overlay de placar completo -->
    <ScoreboardOverlay
      :is-open="showScoreboard"
      @close="showScoreboard = false"
    />

  </main>
</template>

<script setup>
import { ref, watch } from 'vue'
import { useRouter } from 'vue-router'

import { useGameStore }       from '@/stores/game'
import { useModal }           from '@/composables/useModal'
import { useToast }           from '@/composables/useToast'
import { CATEGORIES }         from '@/constants/game'

import PlayerHeader      from '@/components/game/PlayerHeader.vue'
import CategoryList      from '@/components/game/CategoryList.vue'
import ScoringModal      from '@/components/game/ScoringModal.vue'
import ScoreboardOverlay from '@/components/game/ScoreboardOverlay.vue'

const router = useRouter()
const store  = useGameStore()
const modal  = useModal()
const toast  = useToast()

// ── Estado local ─────────────────────────────────────────────────────────────
/** Categoria selecionada para o ScoringModal (null = modal fechado). */
const selectedCategory = ref(null)
const showScoreboard   = ref(false)

// Navega para /end quando o store sinaliza fim de partida
watch(() => store.gameOver, (over) => {
  if (over) router.push('/end')
})

// ── Handlers ─────────────────────────────────────────────────────────────────

/** Abre o modal de pontuação para a categoria escolhida. */
function openScoringModal(catId) {
  selectedCategory.value = CATEGORIES.find(c => c.id === catId) ?? null
}

/**
 * Recebe o resultado do ScoringModal, registra e avança o turno.
 * @param {{ rawPoints: number, isFirstThrow: boolean }} result
 */
function handleScore({ rawPoints, isFirstThrow }) {
  if (!selectedCategory.value) return

  store.scoreCategory(selectedCategory.value.id, { rawPoints, isFirstThrow })
  selectedCategory.value = null

  _finalizeTurn()
}

/** Marca a categoria selecionada como ✕ (zero). */
function handleMarkX() {
  if (!selectedCategory.value) return

  store.scoreCategory(selectedCategory.value.id, { rawPoints: 0, crossed: true })
  selectedCategory.value = null

  _finalizeTurn()
}

/** Avança o turno e notifica o próximo jogador (ou encerra a partida). */
function _finalizeTurn() {
  store.advanceTurn()

  if (!store.gameOver) {
    toast.show(`Vez de ${store.currentPlayer.name}!`)
  }
}

/** Confirma abandono e volta ao menu. */
async function handleAbandon() {
  const ok = await modal.open({
    icon:    '⚠️',
    title:   'Abandonar partida?',
    body:    'Todo o progresso será perdido.',
    okLabel: 'Sim, sair',
  })
  if (ok) {
    store.clearStorage()
    router.push('/')
  }
}
</script>

<style scoped>
.view-game {
  display: flex;
  flex-direction: column;
  min-height: 100dvh;
  padding: 20px 16px 32px;
  max-width: 500px;
  margin: 0 auto;
}

/* ── Placar rápido ────────────────────────────────────────────────────────── */
.quick-scores {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  margin-bottom: 20px;
}

.quick-score-chip {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 8px 14px;
  background: var(--color-surface);
  border-radius: 10px;
  border: 1.5px solid transparent;
  transition: border-color 0.2s;
  min-width: 64px;
}

.quick-score-chip.active {
  border-color: var(--chip-color, var(--color-accent));
  background: var(--color-surface2);
}

.chip-name {
  font-size: 0.72rem;
  color: var(--color-muted);
  text-overflow: ellipsis;
  overflow: hidden;
  white-space: nowrap;
  max-width: 70px;
}

.quick-score-chip.active .chip-name {
  color: var(--chip-color, var(--color-accent));
}

.chip-pts {
  font-size: 1.1rem;
  font-weight: 800;
  color: var(--color-text);
}

/* ── Barra inferior ─────────────────────────────────────────────────────────── */
.bottom-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 0 0;
  border-top: 1px solid var(--color-border);
  margin-top: 20px;
}
</style>
