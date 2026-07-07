<template>
  <main class="view-home">
    <header class="hero">
      <div class="dice-icon" aria-hidden="true">🎲</div>
      <h1>General</h1>
      <p class="subtitle">O clássico jogo de dados para toda a galera</p>
    </header>

    <section class="rules" aria-label="Como jogar">
      <h2 class="rules-title">Como jogar</h2>
      <ul class="rules-list">
        <li><strong>10 rodadas</strong> — os dados são jogados na vida real.</li>
        <li>Selecione a <strong>categoria que caiu</strong> nos dados para registrar os pontos.</li>
        <li>Acertou uma especial no <strong>1º arremesso? Pontos em dobro!</strong></li>
        <li>Não conseguiu combinar nada? Marque <strong>✕</strong> em uma categoria.</li>
        <li>Vence quem tiver <strong>mais pontos</strong> ao final das 10 rodadas.</li>
      </ul>
    </section>

    <footer class="home-footer">
      <RouterLink to="/setup" class="btn btn-primary">🎮 Nova Partida</RouterLink>

      <button
        v-if="hasSavedGame"
        class="btn btn-ghost"
        @click="continueGame"
      >
        ▶ Continuar partida salva
      </button>

      <p class="byline">por Arthur Viegas</p>
    </footer>
  </main>
</template>

<script setup>
import { ref } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import { useGameStore } from '@/stores/game'
import { STORAGE_KEY } from '@/constants/game'

const router = useRouter()
const store  = useGameStore()

// Verifica se há uma partida salva sem precisar carregá-la ainda.
// Leitura defensiva: em contextos com storage bloqueado, localStorage lança.
const hasSavedGame = ref((() => {
  try { return !!localStorage.getItem(STORAGE_KEY) } catch { return false }
})())

function continueGame() {
  if (store.loadFromStorage()) {
    router.push('/game')
  }
}
</script>

<style scoped>
.view-home {
  display: flex;
  flex-direction: column;
  min-height: 100dvh;
  padding: 24px 20px 36px;
  max-width: 500px;
  margin: 0 auto;
  gap: 24px;
}

/* ── Hero ──────────────────────────────────────────────────────────────────── */
.hero {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding: 40px 0 8px;
  flex: 1;
}

.dice-icon {
  font-size: 72px;
  margin-bottom: 16px;
  animation: float 3s ease-in-out infinite;
}

@keyframes float {
  0%, 100% { transform: translateY(0); }
  50%       { transform: translateY(-10px); }
}

h1 {
  font-size: 2.8rem;
  font-weight: 900;
  letter-spacing: 4px;
  text-transform: uppercase;
  color: var(--color-accent);
}

.subtitle {
  color: var(--color-muted);
  margin-top: 8px;
  font-size: 1rem;
}

/* ── Regras ───────────────────────────────────────────────────────────────── */
.rules {
  background: var(--color-surface);
  border-radius: var(--radius);
  padding: 18px 20px;
}

.rules-title {
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 1.5px;
  color: var(--color-muted);
  margin-bottom: 12px;
  font-weight: 600;
}

.rules-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.rules-list li {
  font-size: 0.88rem;
  color: var(--color-muted);
  padding-left: 16px;
  position: relative;
  line-height: 1.5;
}

.rules-list li::before {
  content: '·';
  position: absolute;
  left: 0;
  color: var(--color-accent);
  font-weight: 700;
}

.rules-list strong { color: var(--color-text); }

/* ── Footer ───────────────────────────────────────────────────────────────── */
.home-footer {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.byline {
  text-align: center;
  font-size: 0.75rem;
  color: var(--color-muted);
  opacity: 0.5;
  margin-top: 4px;
}
</style>
