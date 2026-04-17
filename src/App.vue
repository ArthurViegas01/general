<template>
  <!--
    RouterView com slot: permite aplicar transições de página.
    mode="out-in" garante que a página antiga saia antes da nova entrar.
  -->
  <RouterView v-slot="{ Component }">
    <Transition name="page" mode="out-in">
      <component :is="Component" />
    </Transition>
  </RouterView>

  <!-- Componentes globais (sempre montados, controlados por singletons) -->
  <AppModal />
  <AppToast />
</template>

<script setup>
import AppModal from '@/components/ui/AppModal.vue'
import AppToast from '@/components/ui/AppToast.vue'
</script>

<style>
/*
  Transição entre páginas — definida aqui (não "scoped") pois precisa
  estilizar o RouterView e seus filhos.
*/
.page-enter-active,
.page-leave-active { transition: opacity 0.22s ease, transform 0.22s ease; }
.page-enter-from   { opacity: 0; transform: translateX(20px); }
.page-leave-to     { opacity: 0; transform: translateX(-20px); }
</style>
