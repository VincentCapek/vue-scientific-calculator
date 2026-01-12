<template>
  <div class="calculator-shell">
    <div class="calculator-brand">
      <span class="brand-left">CASIO</span>
      <span class="brand-right">fx-991EX</span>
    </div>

    <DisplayPanel
      :mode="angleMode"
      :value="displayValue"
      :expression="displayExpression"
      :shift-active="shiftEnabled"
    />

    <KeypadGrid :shift-active="shiftEnabled" @press="handleKeyPress" />

    <div class="calculator-footer">
      <span class="footer-text">CLASSWIZ</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted } from 'vue';
import DisplayPanel from './DisplayPanel.vue';
import KeypadGrid from './KeypadGrid.vue';
import { useCalculator } from '../composables/useCalculator';

const {
  angleMode,
  shiftEnabled,
  displayValue,
  displayExpression,
  pressKey,
} = useCalculator();

function handleKeyPress(value: string) {
  pressKey(value);
}

// Keyboard support
function handleKeyboard(event: KeyboardEvent) {
  const key = event.key;

  // Prevent default for keys we handle
  if (
    [
      '0',
      '1',
      '2',
      '3',
      '4',
      '5',
      '6',
      '7',
      '8',
      '9',
      '+',
      '-',
      '*',
      '/',
      '.',
      '(',
      ')',
      '^',
      '%',
      'Enter',
      'Escape',
      'Backspace',
    ].includes(key)
  ) {
    event.preventDefault();
  }

  // Map keyboard keys to calculator keys
  switch (key) {
    case '0':
    case '1':
    case '2':
    case '3':
    case '4':
    case '5':
    case '6':
    case '7':
    case '8':
    case '9':
    case '.':
    case '(':
    case ')':
    case '^':
    case '%':
      pressKey(key);
      break;
    case '+':
      pressKey('+');
      break;
    case '-':
      pressKey('−');
      break;
    case '*':
      pressKey('×');
      break;
    case '/':
      pressKey('÷');
      break;
    case 'Enter':
      pressKey('=');
      break;
    case 'Escape':
      pressKey('AC');
      break;
    case 'Backspace':
      pressKey('DEL');
      break;
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleKeyboard);
});

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeyboard);
});
</script>

<style scoped>
.calculator-shell {
  width: 100%;
  background: linear-gradient(to bottom, #34495e 0%, #2c3e50 100%);
  border-radius: 16px;
  padding: 20px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.1);
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.calculator-brand {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 8px;
  color: #ecf0f1;
}

.brand-left {
  font-size: 20px;
  font-weight: 700;
  letter-spacing: 2px;
  font-family: 'Arial Black', sans-serif;
}

.brand-right {
  font-size: 14px;
  font-weight: 600;
  letter-spacing: 1px;
  font-family: 'Courier New', monospace;
}

.calculator-footer {
  text-align: center;
  color: #95a5a6;
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 1px;
  padding: 4px;
}

.footer-text {
  opacity: 0.7;
}
</style>
