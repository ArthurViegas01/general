<template>
  <!--
    Teleport garante que o modal seja renderizado direto no <body>,
    evitando problemas de z-index com elementos pai.
  -->
  <Teleport to="body">
    <Transition name="modal">
      <div
        v-if="isOpen"
        class="modal-overlay"
        role="dialog"
        aria-modal="true"
        :aria-labelledby="'modal-title'"
        @click.self="cancel"
      >
        <div class="modal-panel">
          <div class="modal-icon" aria-hidden="true">{{ config.icon }}</div>
          <h3 id="modal-title" class="modal-title">{{ config.title }}</h3>
          <p class="modal-body">{{ config.body }}</p>

          <div class="modal-actions">
            <button class="btn btn-ghost" @click="cancel">Cancelar</button>
            <button class="btn btn-primary" @click="confirm">{{ config.okLabel }}</button>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import { useModal } from '@/composables/useModal'

// Consome o singleton — não precisa de props
const { isOpen, config, confirm, cancel } = useModal()
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.72);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  z-index: 200;
}

.modal-panel {
  background: var(--color-surface2);
  border: 1.5px solid var(--color-border);
  border-radius: 18px;
  padding: 28px 22px;
  max-width: 340px;
  width: 100%;
  text-align: center;
}

.modal-icon  { font-size: 2.4rem; margin-bottom: 10px; }
.modal-title { font-size: 1.15rem; font-weight: 700; margin-bottom: 8px; }
.modal-body  { color: var(--color-muted); font-size: 0.9rem; margin-bottom: 22px; line-height: 1.5; }

.modal-actions         { display: flex; gap: 10px; }
.modal-actions .btn    { flex: 1; }

/* Transição de entrada/saída */
.modal-enter-active,
.modal-leave-active    { transition: opacity 0.2s ease; }
.modal-enter-from,
.modal-leave-to        { opacity: 0; }

.modal-enter-active .modal-panel,
.modal-leave-active .modal-panel { transition: transform 0.22s cubic-bezier(0.34, 1.56, 0.64, 1); }
.modal-enter-from .modal-panel,
.modal-leave-to .modal-panel     { transform: scale(0.88); }
</style>
