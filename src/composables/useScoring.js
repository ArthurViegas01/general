/**
 * composables/useScoring.js
 *
 * Funções utilitárias de pontuação.
 * Nesta versão (scorekeeper), os dados são físicos — o usuário informa
 * o resultado manualmente, então não há validação baseada em dados virtuais.
 */

export function useScoring() {
  /**
   * Soma o total de pontos de um jogador.
   *
   * @param {Record<string, { final: number }>} scores
   * @returns {number}
   */
  function getTotal(scores) {
    return Object.values(scores).reduce((sum, e) => sum + (e?.final ?? 0), 0)
  }

  return { getTotal }
}
