<template>
  <div class="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-purple-700 flex items-center justify-center p-5">
    <div class="w-full max-w-3xl flex flex-col items-center gap-5">
      <!-- Titre -->
      <h1 class="text-3xl sm:text-4xl font-bold text-white text-center drop-shadow-lg">
        Scientific Calculator
      </h1>

      <!-- Sous-titre -->
      <p class="text-base sm:text-lg text-white/90 -mt-3 text-center">
        Casio fx-991EX inspired
      </p>

      <!-- Calculatrice en pleine largeur -->
      <div class="w-full">
        <CalculatorShell />
      </div>

      <!-- Informations -->
      <div class="text-center text-white/80 text-sm max-w-md w-full">
        <p class="my-2">Built with Vue 3 + TypeScript</p>
        <p class="text-xs leading-relaxed opacity-70">
          Keyboard shortcuts: Numbers,
          <kbd class="kbd">+</kbd> <kbd class="kbd">-</kbd> <kbd class="kbd">*</kbd> <kbd class="kbd">/</kbd>
          <kbd class="kbd">^</kbd> <kbd class="kbd">%</kbd> <kbd class="kbd">(</kbd> <kbd class="kbd">)</kbd>
          <kbd class="kbd">Enter</kbd> = Evaluate,
          <kbd class="kbd">Esc</kbd> = Clear, <kbd class="kbd">Backspace</kbd> = Delete
        </p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import CalculatorShell from './components/CalculatorShell.vue';
</script>

<style lang="scss">
/* Reset minimal */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

/* Style pour les kbd tags */
.kbd {
  @apply bg-white/20 px-1.5 py-0.5 rounded border border-white/30 shadow-sm;
  font-family: 'Courier New', monospace;
  font-size: 10px;
}
</style>
