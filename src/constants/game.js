/**
 * constants/game.js
 * Todas as constantes do domínio do jogo — centralizadas aqui para evitar
 * magic numbers e strings espalhados pelo código.
 */

/**
 * Definição das 11 categorias de pontuação do General.
 * @type {Array<{
 *   id: string,
 *   name: string,
 *   type: 'num' | 'spe',
 *   val: number | null,
 *   basePts: number | null
 * }>}
 */
export const CATEGORIES = [
  { id: 'ones',       name: 'Uns',                    type: 'num', val: 1, basePts: null },
  { id: 'twos',       name: 'Dois',                   type: 'num', val: 2, basePts: null },
  { id: 'threes',     name: 'Três',                   type: 'num', val: 3, basePts: null },
  { id: 'fours',      name: 'Quatro',                 type: 'num', val: 4, basePts: null },
  { id: 'fives',      name: 'Cinco',                  type: 'num', val: 5, basePts: null },
  { id: 'sixes',      name: 'Seis',                   type: 'num', val: 6, basePts: null },
  { id: 'low_seq',    name: 'Seq. Baixa (1-2-3-4-5)', type: 'spe', val: null, basePts: 20 },
  { id: 'high_seq',   name: 'Seq. Alta (2-3-4-5-6)',  type: 'spe', val: null, basePts: 20 },
  { id: 'full_house', name: 'Full House',              type: 'spe', val: null, basePts: 40 },
  { id: 'four_kind',  name: 'Quadra',                 type: 'spe', val: null, basePts: 50 },
  { id: 'general',    name: 'General',                type: 'spe', val: null, basePts: 60 },
]

/** Paleta de cores para até 6 jogadores. */
export const PLAYER_COLORS = [
  '#e8445a',
  '#4a90e2',
  '#3ec97a',
  '#b06ce2',
  '#f5a623',
  '#e2609a',
]

/** Número total de rodadas por partida. */
export const TOTAL_ROUNDS = 11

/** Número de dados usados no jogo. */
export const TOTAL_DICE = 5

/** Máximo de arremessos por turno. */
export const MAX_ROLLS = 3

/** Chave usada para persistir o estado no localStorage. */
export const STORAGE_KEY = 'general_game_state'
