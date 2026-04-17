<template>
  <main class="view-setup">
    <header class="setup-header">
      <RouterLink to="/" class="btn-back">← Voltar</RouterLink>
      <h1>Jogadores</h1>
      <p>De 2 a {{ MAX_PLAYERS }} jogadores</p>
    </header>

    <section class="player-section">
      <!--
        TransitionGroup: anima a entrada/saída de jogadores na lista.
        "tag=div" para não introduzir um elemento extra desnecessário.
      -->
      <TransitionGroup name="player-list" tag="div" class="player-list">
        <div
          v-for="(player, idx) in players"
          :key="player.id"
          class="player-row"
        >
          <span class="color-dot" :style="{ background: PLAYER_COLORS[idx] }" />

          <input
            v-model="player.name"
            :placeholder="`Jogador ${idx + 1}`"
            maxlength="18"
            autocomplete="off"
            inputmode="text"
            class="player-input"
            @keydown.enter="focusNext(idx)"
          />

          <button
            class="btn-del"
            :disabled="players.length <= 2"
            :title="players.length <= 2 ? 'Mínimo 2 jogadores' : 'Remover jogador'"
            @click="removePlayer(idx)"
          >×</button>
        </div>
      </TransitionGroup>

      <button
        v-if="players.length < MAX_PLAYERS"
        class="btn-add"
        @click="addPlayer"
      >
        + Adicionar jogador
      </button>
    </section>

    <footer class="setup-footer">
      <button class="btn btn-primary" @click="handleStart">
        ▶ Iniciar Partida
      </button>
    </footer>
  </main>
</template>

<script setup>
import { ref, nextTick } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import { useGameStore } from '@/stores/game'
import { useToast } from '@/composables/useToast'
import { PLAYER_COLORS } from '@/constants/game'

const MAX_PLAYERS = 6

const router = useRouter()
const store  = useGameStore()
const toast  = useToast()

// Contador local para gerar IDs únicos (necessário para TransitionGroup keys)
let _uid = 0

const players = ref([
  { id: ++_uid, name: '' },
  { id: ++_uid, name: '' },
])

function addPlayer() {
  if (players.value.length >= MAX_PLAYERS) return
  players.value.push({ id: ++_uid, name: '' })
  // Foca o novo input após o próximo ciclo de renderização
  nextTick(() => {
    const inputs = document.querySelectorAll('.player-input')
    inputs[inputs.length - 1]?.focus()
  })
}

function removePlayer(idx) {
  if (players.value.length <= 2) {
    toast.show('Mínimo 2 jogadores!')
    return
  }
  players.value.splice(idx, 1)
}

function focusNext(idx) {
  const inputs = document.querySelectorAll('.player-input')
  const next = inputs[idx + 1]
  if (next) next.focus()
  else handleStart()
}

function handleStart() {
  const names = players.value.map((p, i) => p.name.trim() || `Jogador ${i + 1}`)
  store.startGame(names)
  router.push('/game')
}
</script>

<style scoped>
.view-setup {
  display: flex;
  flex-direction: column;
  min-height: 100dvh;
  padding: 24px 20px 36px;
  max-width: 500px;
  margin: 0 auto;
  gap: 20px;
}

/* ── Header ───────────────────────────────────────────────────────────────── */
.setup-header {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding-top: 8px;
}

.btn-back {
  align-self: flex-start;
  font-size: 0.85rem;
  color: var(--color-muted);
  text-decoration: none;
  margin-bottom: 8px;
}
.btn-back:hover { color: var(--color-text); }

h1 { font-size: 1.8rem; font-weight: 800; }
h1 + p { color: var(--color-muted); font-size: 0.9rem; }

/* ── Lista de jogadores ───────────────────────────────────────────────────── */
.player-section { flex: 1; }

.player-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 12px;
  position: relative;
}

.player-row {
  display: flex;
  align-items: center;
  gap: 8px;
}

.color-dot {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  flex-shrink: 0;
}

.player-input {
  flex: 1;
  padding: 13px 14px;
  background: var(--color-surface2);
  border: 1.5px solid var(--color-border);
  border-radius: 10px;
  color: var(--color-text);
  font-size: 1rem;
  outline: none;
  transition: border-color 0.2s ease;
}
.player-input:focus       { border-color: var(--color-accent); }
.player-input::placeholder { color: var(--color-muted); }

.btn-del {
  background: none;
  border: none;
  color: var(--color-muted);
  font-size: 1.4rem;
  cursor: pointer;
  padding: 4px 8px;
  line-height: 1;
  transition: color 0.15s;
}
.btn-del:not(:disabled):active { color: var(--color-accent); }
.btn-del:disabled              { opacity: 0.3; cursor: default; }

.btn-add {
  width: 100%;
  padding: 12px;
  background: var(--color-surface);
  border: 1.5px dashed var(--color-border);
  border-radius: 10px;
  color: var(--color-muted);
  font-size: 0.9rem;
  cursor: pointer;
  transition: border-color 0.2s, color 0.2s;
}
.btn-add:active { border-color: var(--color-accent); color: var(--color-accent); }

/* ── Footer ───────────────────────────────────────────────────────────────── */
.setup-footer { margin-top: auto; }

/* ── TransitionGroup ──────────────────────────────────────────────────────── */
.player-list-enter-active,
.player-list-leave-active { transition: opacity 0.25s ease, transform 0.25s ease; }
.player-list-enter-from,
.player-list-leave-to     { opacity: 0; transform: translateX(-16px); }
.player-list-leave-active { position: absolute; }
</style>
