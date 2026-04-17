<template>
  <Teleport to="body">
    <Transition name="overlay">
      <div
        v-if="isOpen"
        class="overlay"
        role="dialog"
        aria-modal="true"
        aria-label="Placar"
        @click.self="$emit('close')"
      >
        <div class="panel">
          <div class="panel-header">
            <h2>📊 Placar</h2>
            <button class="btn-close" aria-label="Fechar" @click="$emit('close')">✕</button>
          </div>

          <!-- Scroll horizontal para muitos jogadores -->
          <div class="table-scroll">
            <table class="score-table">
              <thead>
                <tr>
                  <th>Categoria</th>
                  <th
                    v-for="p in store.players"
                    :key="p.name"
                    :style="{ color: p.color }"
                  >{{ p.name }}</th>
                </tr>
              </thead>

              <tbody>
                <!-- Seção: Numéricas -->
                <tr class="section-row">
                  <td :colspan="store.players.length + 1">Numéricas</td>
                </tr>
                <tr v-for="cat in numericCats" :key="cat.id">
                  <td class="cat-col">{{ cat.name }}</td>
                  <td v-for="p in store.players" :key="p.name" class="score-col">
                    <ScoreCell :entry="p.scores[cat.id]" />
                  </td>
                </tr>

                <!-- Seção: Especiais -->
                <tr class="section-row">
                  <td :colspan="store.players.length + 1">Especiais</td>
                </tr>
                <tr v-for="cat in specialCats" :key="cat.id">
                  <td class="cat-col">{{ cat.name }}</td>
                  <td v-for="p in store.players" :key="p.name" class="score-col">
                    <ScoreCell :entry="p.scores[cat.id]" />
                  </td>
                </tr>
              </tbody>

              <tfoot>
                <tr class="total-row">
                  <td>Total</td>
                  <td v-for="p in store.players" :key="p.name">
                    {{ store.getPlayerTotal(p) }}
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>

          <button class="btn btn-ghost mt16" @click="$emit('close')">← Fechar</button>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import { computed, defineComponent, h } from 'vue'
import { CATEGORIES } from '@/constants/game'
import { useGameStore } from '@/stores/game'

defineProps({
  isOpen: { type: Boolean, required: true },
})

defineEmits(['close'])

const store = useGameStore()

const numericCats = computed(() => CATEGORIES.filter(c => c.type === 'num'))
const specialCats = computed(() => CATEGORIES.filter(c => c.type === 'spe'))

/**
 * Componente inline para renderizar uma célula do placar.
 * Mantém a lógica de exibição próxima ao contexto onde é usada.
 */
const ScoreCell = defineComponent({
  props: { entry: { default: undefined } },
  setup(props) {
    return () => {
      const e = props.entry
      if (e === undefined)  return h('span', { class: 'cell-empty' }, '—')
      if (e.crossed)        return h('span', { class: 'cell-cross' }, '✕')
      if (e.doubled)        return h('span', { class: 'cell-gold'  }, `⭐${e.final}`)
      return                       h('span', { class: 'cell-green' }, String(e.final))
    }
  },
})
</script>

<style scoped>
.overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.75);
  z-index: 100;
  overflow-y: auto;
  padding: 20px 16px;
  display: flex;
  align-items: flex-start;
  justify-content: center;
}

.panel {
  background: var(--color-surface);
  border-radius: 18px;
  padding: 22px 18px;
  width: 100%;
  max-width: 500px;
}

.panel-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 16px;
}

.panel-header h2 { font-size: 1.3rem; }

.btn-close {
  background: none;
  border: none;
  color: var(--color-muted);
  font-size: 1.2rem;
  cursor: pointer;
  padding: 4px 8px;
}

.table-scroll { overflow-x: auto; }

.score-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.82rem;
  white-space: nowrap;
}

.score-table th {
  padding: 5px 8px;
  text-align: center;
  font-size: 0.72rem;
  text-transform: uppercase;
  letter-spacing: 0.8px;
  color: var(--color-muted);
}
.score-table th:first-child { text-align: left; }

.score-table td {
  padding: 7px 8px;
  border-bottom: 1px solid var(--color-border);
  text-align: center;
}

.cat-col   { text-align: left; color: var(--color-text); }
.score-col { min-width: 52px; }

.section-row td {
  background: var(--color-surface2);
  font-size: 0.7rem;
  text-transform: uppercase;
  letter-spacing: 1px;
  color: var(--color-muted);
  padding: 4px 8px;
}

.total-row td {
  font-weight: 800;
  font-size: 1rem;
  color: var(--color-accent);
  border-top: 2px solid var(--color-border);
  border-bottom: none;
  padding-top: 10px;
}

/* Células de pontuação (renderizadas pelo ScoreCell inline) */
:deep(.cell-empty) { color: var(--color-muted); }
:deep(.cell-cross) { color: var(--color-accent); font-weight: 700; }
:deep(.cell-gold)  { color: var(--color-gold);   font-weight: 700; }
:deep(.cell-green) { color: var(--color-green);  font-weight: 700; }

/* Transição */
.overlay-enter-active, .overlay-leave-active { transition: opacity 0.25s ease; }
.overlay-enter-from,   .overlay-leave-to     { opacity: 0; }
.overlay-enter-active .panel,
.overlay-leave-active .panel { transition: transform 0.25s ease; }
.overlay-enter-from .panel,
.overlay-leave-to .panel     { transform: translateY(20px); }
</style>
