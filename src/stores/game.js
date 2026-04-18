import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { useScoring } from '@/composables/useScoring'
import { PLAYER_COLORS, TOTAL_ROUNDS, STORAGE_KEY } from '@/constants/game'

export const useGameStore = defineStore('game', () => {
  const { getTotal } = useScoring()

  const players      = ref([])
  const currentIndex = ref(0)
  const round        = ref(1)

  const currentPlayer = computed(() => players.value[currentIndex.value] ?? null)
  const gameOver      = computed(() => round.value > TOTAL_ROUNDS)

  function startGame(playerNames) {
    players.value      = playerNames.map((name, i) => ({ name, color: PLAYER_COLORS[i], scores: {} }))
    currentIndex.value = 0
    round.value        = 1
  }

  function rematchGame(playerList) {
    players.value      = playerList.map(({ name, color }) => ({ name, color, scores: {} }))
    currentIndex.value = 0
    round.value        = 1
  }

  function scoreCategory(catId, { rawPoints = 0, isFirstThrow = false, crossed = false } = {}) {
    if (!currentPlayer.value) return
    if (currentPlayer.value.scores[catId] !== undefined) return

    const isCrossed = crossed || rawPoints === 0
    const doubled   = !isCrossed && isFirstThrow
    const final     = doubled ? rawPoints * 2 : rawPoints

    currentPlayer.value.scores[catId] = {
      raw: rawPoints, final: isCrossed ? 0 : final, doubled, crossed: isCrossed,
    }
  }

  function advanceTurn() {
    currentIndex.value++
    if (currentIndex.value >= players.value.length) {
      currentIndex.value = 0
      round.value++
    }
    _saveToStorage()
  }

  function getPlayerTotal(player) { return getTotal(player.scores) }

  function getRanking() {
    return [...players.value]
      .map(p => ({ ...p, total: getPlayerTotal(p) }))
      .sort((a, b) => b.total - a.total)
  }

  function loadFromStorage() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (!raw) return false
      const saved = JSON.parse(raw)
      if (!saved?.players?.length) return false
      players.value      = saved.players
      currentIndex.value = saved.currentIndex ?? 0
      round.value        = saved.round        ?? 1
      return true
    } catch { return false }
  }

  function clearStorage() {
    try { localStorage.removeItem(STORAGE_KEY) } catch { /* noop */ }
  }

  function _saveToStorage() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        players: players.value, currentIndex: currentIndex.value, round: round.value,
      }))
    } catch { /* noop */ }
  }

  return {
    players, currentIndex, round,
    currentPlayer, gameOver,
    startGame, rematchGame, scoreCategory, advanceTurn,
    getPlayerTotal, getRanking,
    loadFromStorage, clearStorage,
  }
})
