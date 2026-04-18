<template>
  <main class="view-game">
    <PlayerHeader :player="store.currentPlayer" :round="store.round">
      <template #actions>
        <button class="btn btn-outline btn-sm" aria-label="Ver placar" @click="showScoreboard = true">
          📊
        </button>
      </template>
    </PlayerHeader>

    <div class="quick-scores">
      <div
        v-for="(p, i) in store.players"
        :key="p.name"
        class="quick-score-chip"
        :class="{ active: i === store.currentIndex }"
        :style="{ '--chip-color': p.color }"
      >
        <span class="chip-name">{{ p.name }}</span>
        <span class="chip-pts" :style="i === store.currentIndex ? { color: p.color } : {}">
          {{ store.getPlayerTotal(p) }}
        </span>
      </div>
    </div>

    <CategoryList :player="store.currentPlayer" @select="openScoringModal" />

    <div class="bottom-bar">
      <button class="btn btn-outline btn-sm flex-grow" @click="showScoreboard = true">
        📊 Placar completo
      </button>
      <button class="btn btn-outline btn-sm btn-danger" @click="handleAbandon">
        ✕ Sair
      </button>
    </div>

    <ScoringModal
      :category="selectedCategory"
      :is-open="selectedCategory !== null"
      @score="handleScore"
      @mark-x="handleMarkX"
      @close="selectedCategory = null"
    />

    <ScoreboardOverlay :is-open="showScoreboard" @close="closeScoreboard()" />
  </main>
</template>

<script setup>
import { ref, watch, onMounted, onUnmounted } from 'vue'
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

const selectedCategory = ref(null)
const showScoreboard   = ref(false)

watch(() => store.gameOver, (over) => { if (over) router.push('/end') })

let _ignoreNextPop = false

watch(showScoreboard, (open) => {
  if (open) history.pushState({ _scoreboard: true }, '', location.href)
})

function _handlePopState() {
  if (_ignoreNextPop) { _ignoreNextPop = false; return }
  if (showScoreboard.value) showScoreboard.value = false
}

function closeScoreboard() {
  if (!showScoreboard.value) return
  showScoreboard.value = false
  if (history.state && history.state._scoreboard) {
    _ignoreNextPop = true
    history.back()
  }
}

onMounted(()   => window.addEventListener('popstate', _handlePopState))
onUnmounted(() => window.removeEventListener('popstate', _handlePopState))

function openScoringModal(catId) {
  selectedCategory.value = CATEGORIES.find(c => c.id === catId) ?? null
}

function handleScore({ rawPoints, isFirstThrow }) {
  if (!selectedCategory.value) return
  store.scoreCategory(selectedCategory.value.id, { rawPoints, isFirstThrow })
  selectedCategory.value = null
  _finalizeTurn()
}

function handleMarkX() {
  if (!selectedCategory.value) return
  store.scoreCategory(selectedCategory.value.id, { rawPoints: 0, crossed: true })
  selectedCategory.value = null
  _finalizeTurn()
}

function _finalizeTurn() {
  store.advanceTurn()
  if (!store.gameOver) toast.show('Vez de ' + store.currentPlayer.name + '!')
}

async function handleAbandon() {
  const ok = await modal.open({
    icon: '⚠️', title: 'Abandonar partida?',
    body: 'Todo o progresso sera perdido.', okLabel: 'Sim, sair',
  })
  if (ok) { store.clearStorage(); router.push('/') }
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
  padding: 8px 16px;
  background: var(--color-surface);
  border-radius: 12px;
  border: 1.5px solid transparent;
  transition: border-color 0.2s, background 0.2s, box-shadow 0.2s;
  min-width: 68px;
}
.quick-score-chip.active {
  border-color: var(--chip-color, var(--color-accent));
  background: var(--color-surface2);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--chip-color, var(--color-accent)) 18%, transparent);
}
.chip-name {
  font-size: 0.7rem;
  color: var(--color-muted);
  text-overflow: ellipsis;
  overflow: hidden;
  white-space: nowrap;
  max-width: 72px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}
.quick-score-chip.active .chip-name { color: var(--chip-color, var(--color-accent)); }
.chip-pts {
  font-size: 1.2rem;
  font-weight: 900;
  color: var(--color-text);
  line-height: 1.2;
  margin-top: 1px;
}
.bottom-bar {
  display: flex;
  gap: 10px;
  padding: 16px 0 0;
  border-top: 1px solid var(--color-border);
  margin-top: 20px;
}
.flex-grow { flex: 1; }
</style>
