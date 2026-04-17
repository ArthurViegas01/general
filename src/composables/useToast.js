/**
 * composables/useToast.js
 *
 * Notificação toast global (singleton por módulo).
 * O componente AppToast.vue consome este composable para renderizar.
 *
 * Uso:
 *   const toast = useToast()
 *   toast.show('Vez de João!')
 */

import { ref } from 'vue'

// ── Singleton state ────────────────────────────────────────────────────────────
const message = ref('')
const visible = ref(false)
let _timer    = null

// ── Composable ─────────────────────────────────────────────────────────────────
export function useToast() {
  /**
   * Exibe o toast com uma mensagem por `duration` milissegundos.
   *
   * @param {string} msg
   * @param {number} [duration=2600]
   */
  function show(msg, duration = 2600) {
    message.value = msg
    visible.value = true
    clearTimeout(_timer)
    _timer = setTimeout(() => { visible.value = false }, duration)
  }

  return { message, visible, show }
}
