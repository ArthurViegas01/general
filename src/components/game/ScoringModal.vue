<template>
  <Teleport to="body">
    <Transition name="scoring-modal">
      <div
        v-if="isOpen && category"
        class="overlay"
        role="dialog"
        aria-modal="true"
        @click.self="$emit('close')"
      >
        <div class="panel">

          <!-- Cabeçalho -->
          <div class="panel-header">
            <span class="cat-icon" aria-hidden="true">{{ catIcon }}</span>
            <div class="cat-info">
              <p class="cat-label">Pontuar em</p>
              <h3 class="cat-name">{{ category.name }}</h3>
            </div>
            <button class="btn-close" aria-label="Fechar" @click="$emit('close')">✕</button>
          </div>

          <!-- ── Categoria numérica ── -->
          <div v-if="category.type === 'num'" class="input-section">
            <p class="prompt">
              Quantos dados de valor <strong>{{ category.val }}</strong> caíram?
            </p>

            <!-- Stepper -->
            <div class="stepper">
              <button
                class="step-btn"
                :disabled="diceCount <= 0"
                aria-label="Diminuir"
                @click="diceCount = Math.max(0, diceCount - 1)"
              >−</button>

              <span class="step-value">{{ diceCount }}</span>

              <button
                class="step-btn"
                :disabled="diceCount >= 5"
                aria-label="Aumentar"
                @click="diceCount = Math.min(5, diceCount + 1)"
              >+</button>
            </div>

            <!-- Preview de pontuação -->
            <p v-if="diceCount > 0" class="score-preview">
              {{ diceCount }} × {{ category.val }} =
              <strong>{{ rawPoints }} pts</strong>
              <span v-if="isFirstThrow" class="doubled-note">
                × 2 = <strong class="gold">{{ finalPoints }} pts</strong>
              </span>
            </p>
            <p v-else class="score-preview zero">
              Sem dados — marque ✕
            </p>
          </div>

          <!-- ── Categoria especial ── -->
          <div v-else class="input-section special">
            <p class="special-pts">{{ category.basePts }} pts</p>
            <p v-if="isFirstThrow" class="doubled-preview">
              × 2 = <strong>{{ finalPoints }} pts</strong>
            </p>
          </div>

          <!-- Toggle: primeiro arremesso (apenas categorias especiais) -->
          <button
            v-if="rawPoints > 0 && category.type === 'spe'"
            class="first-throw-toggle"
            :class="{ active: isFirstThrow }"
            @click="isFirstThrow = !isFirstThrow"
          >
            <span class="toggle-star">{{ isFirstThrow ? '⭐' : '☆' }}</span>
            <span class="toggle-text">
              Acertou no <strong>1º arremesso</strong>
              <em>{{ isFirstThrow ? '— dobra os pontos!' : '— toque para ativar' }}</em>
            </span>
          </button>

          <!-- Resumo final -->
          <div v-if="rawPoints > 0 && (category.type === 'spe' || diceCount > 0)" class="score-summary">
            <span class="summary-label">Pontuação final:</span>
            <span class="summary-pts" :class="{ gold: isFirstThrow }">
              {{ isFirstThrow ? '⭐ ' : '' }}{{ finalPoints }} pts
            </span>
          </div>

          <!-- Ações -->
          <div class="actions">
            <button class="btn btn-cross" @click="$emit('mark-x')">✕ Zerar</button>
            <button
              class="btn btn-primary"
              :disabled="category.type === 'num' && diceCount === 0"
              @click="handleConfirm"
            >
              Confirmar
            </button>
          </div>

        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import { ref, computed, watch } from 'vue'

const props = defineProps({
  /** Categoria selecionada para pontuação. */
  category: { type: Object, default: null },
  /** Controla visibilidade do modal. */
  isOpen:   { type: Boolean, required: true },
})

const emit = defineEmits(['score', 'mark-x', 'close'])

// ── Estado interno ─────────────────────────────────────────────────────────
const diceCount    = ref(0)
const isFirstThrow = ref(false)

// Reseta ao abrir com nova categoria
watch(() => [props.isOpen, props.category], () => {
  diceCount.value    = 0
  isFirstThrow.value = false
})

// ── Computeds ───────────────────────────────────────────────────────────────
const rawPoints = computed(() => {
  if (!props.category) return 0
  if (props.category.type === 'num') return diceCount.value * props.category.val
  return props.category.basePts
})

const finalPoints = computed(() =>
  isFirstThrow.value && rawPoints.value > 0
    ? rawPoints.value * 2
    : rawPoints.value
)

const catIcon = computed(() => {
  if (!props.category) return '🎲'
  const icons = {
    ones: '1️⃣', twos: '2️⃣', threes: '3️⃣', fours: '4️⃣', fives: '5️⃣', sixes: '6️⃣',
    low_seq: '📈', high_seq: '📈', full_house: '🏠', four_kind: '4️⃣', general: '🎯',
  }
  return icons[props.category.id] ?? '🎲'
})

// ── Handlers ────────────────────────────────────────────────────────────────
function handleConfirm() {
  emit('score', {
    rawPoints:    rawPoints.value,
    // Dobro só vale para categorias especiais
    isFirstThrow: props.category.type === 'spe' && isFirstThrow.value,
  })
}
</script>

<style scoped>
/* ── Overlay ──────────────────────────────────────────────────────────────── */
.overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.72);
  display: flex;
  align-items: flex-end;   /* desliza de baixo no mobile */
  justify-content: center;
  z-index: 150;
  padding: 0 0 env(safe-area-inset-bottom, 0);
}

/* ── Painel ───────────────────────────────────────────────────────────────── */
.panel {
  background: var(--color-surface);
  border-radius: 24px 24px 0 0;
  padding: 24px 20px 36px;
  width: 100%;
  max-width: 500px;
  display: flex;
  flex-direction: column;
  gap: 18px;
}

/* ── Header ───────────────────────────────────────────────────────────────── */
.panel-header {
  display: flex;
  align-items: center;
  gap: 12px;
}

.cat-icon  { font-size: 2rem; flex-shrink: 0; }
.cat-info  { flex: 1; }
.cat-label { font-size: 0.72rem; text-transform: uppercase; letter-spacing: 1px; color: var(--color-muted); }
.cat-name  { font-size: 1.3rem; font-weight: 800; }

.btn-close {
  background: none;
  border: none;
  color: var(--color-muted);
  font-size: 1.1rem;
  cursor: pointer;
  padding: 6px 8px;
}

/* ── Input section ────────────────────────────────────────────────────────── */
.input-section { display: flex; flex-direction: column; align-items: center; gap: 12px; }

.prompt { font-size: 0.95rem; color: var(--color-muted); text-align: center; }
.prompt strong { color: var(--color-text); }

/* Stepper */
.stepper {
  display: flex;
  align-items: center;
  gap: 0;
  background: var(--color-surface2);
  border-radius: 14px;
  overflow: hidden;
  border: 1.5px solid var(--color-border);
}

.step-btn {
  background: none;
  border: none;
  color: var(--color-text);
  font-size: 1.6rem;
  font-weight: 300;
  width: 56px;
  height: 56px;
  cursor: pointer;
  transition: background 0.15s;
  display: flex;
  align-items: center;
  justify-content: center;
}
.step-btn:active:not(:disabled) { background: var(--color-border); }
.step-btn:disabled               { opacity: 0.3; cursor: default; }

.step-value {
  font-size: 1.8rem;
  font-weight: 800;
  width: 64px;
  text-align: center;
  color: var(--color-accent);
  border-left: 1px solid var(--color-border);
  border-right: 1px solid var(--color-border);
  line-height: 56px;
  height: 56px;
}

/* Score preview */
.score-preview       { font-size: 0.95rem; color: var(--color-muted); }
.score-preview strong { color: var(--color-text); }
.score-preview.zero  { color: var(--color-accent); font-style: italic; }
.doubled-note        { margin-left: 6px; }
.gold                { color: var(--color-gold) !important; }

/* Especial */
.special { padding: 8px 0; }
.special-pts {
  font-size: 2.2rem;
  font-weight: 900;
  color: var(--color-text);
}
.doubled-preview {
  font-size: 1rem;
  color: var(--color-muted);
}
.doubled-preview strong { color: var(--color-gold); }

/* ── Toggle primeiro arremesso ────────────────────────────────────────────── */
.first-throw-toggle {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  padding: 14px 16px;
  background: var(--color-surface2);
  border: 1.5px solid var(--color-border);
  border-radius: var(--radius);
  cursor: pointer;
  text-align: left;
  transition: border-color 0.2s, background 0.2s;
}

.first-throw-toggle.active {
  border-color: var(--color-gold);
  background: rgba(245, 197, 24, 0.08);
}
.first-throw-toggle:active { opacity: 0.85; }

.toggle-star { font-size: 1.4rem; flex-shrink: 0; }

.toggle-text {
  display: flex;
  flex-direction: column;
  gap: 1px;
  font-size: 0.9rem;
  color: var(--color-text);
}
.toggle-text em {
  font-style: normal;
  font-size: 0.78rem;
  color: var(--color-muted);
}
.toggle-text strong { color: var(--color-text); }

/* ── Resumo ───────────────────────────────────────────────────────────────── */
.score-summary {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 16px;
  background: var(--color-surface2);
  border-radius: 10px;
}

.summary-label { font-size: 0.85rem; color: var(--color-muted); }
.summary-pts   { font-size: 1.3rem; font-weight: 800; color: var(--color-green); }
.summary-pts.gold { color: var(--color-gold); }

/* ── Ações ────────────────────────────────────────────────────────────────── */
.actions {
  display: flex;
  gap: 10px;
}
.actions .btn { flex: 1; }

.btn-cross {
  background: transparent;
  border: 1.5px solid var(--color-accent);
  color: var(--color-accent);
  border-radius: var(--radius);
  padding: 15px;
  font-size: 1rem;
  font-weight: 700;
  cursor: pointer;
  transition: background 0.15s;
  text-align: center;
}
.btn-cross:active { background: rgba(232, 68, 90, 0.12); }

/* ── Transição ────────────────────────────────────────────────────────────── */
.scoring-modal-enter-active,
.scoring-modal-leave-active { transition: opacity 0.25s ease; }
.scoring-modal-enter-from,
.scoring-modal-leave-to     { opacity: 0; }

.scoring-modal-enter-active .panel,
.scoring-modal-leave-active .panel { transition: transform 0.28s cubic-bezier(0.32, 0.72, 0, 1); }
.scoring-modal-enter-from .panel,
.scoring-modal-leave-to .panel     { transform: translateY(100%); }
</style>
