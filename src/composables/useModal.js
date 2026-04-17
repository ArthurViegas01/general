/**
 * composables/useModal.js
 *
 * Modal global com API baseada em Promise.
 * O estado é um singleton em nível de módulo — compartilhado por todas as
 * instâncias de useModal() sem precisar de provide/inject.
 *
 * Uso:
 *   const modal = useModal()
 *   const confirmed = await modal.open({ icon: '✅', title: '...', body: '...' })
 *   if (confirmed) { ... }
 */

import { ref } from 'vue'

// ── Singleton state ────────────────────────────────────────────────────────────
const isOpen = ref(false)
const config = ref({
  icon:    '❓',
  title:   '',
  body:    '',
  okLabel: 'Confirmar',
})

/** @type {((value: boolean) => void) | null} */
let _resolve = null

// ── Composable ─────────────────────────────────────────────────────────────────
export function useModal() {
  /**
   * Abre o modal e retorna uma Promise que resolve com `true` (confirmado)
   * ou `false` (cancelado).
   *
   * @param {{ icon?: string, title: string, body: string, okLabel?: string }} options
   * @returns {Promise<boolean>}
   */
  function open({ icon = '❓', title, body, okLabel = 'Confirmar' }) {
    config.value = { icon, title, body, okLabel }
    isOpen.value = true

    return new Promise(resolve => {
      _resolve = resolve
    })
  }

  function confirm() {
    isOpen.value = false
    _resolve?.(true)
    _resolve = null
  }

  function cancel() {
    isOpen.value = false
    _resolve?.(false)
    _resolve = null
  }

  return { isOpen, config, open, confirm, cancel }
}
