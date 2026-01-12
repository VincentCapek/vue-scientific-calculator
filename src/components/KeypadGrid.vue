<template>
  <div class="keypad-grid">
    <!-- Row 1 -->
    <CalcButton label="SHIFT" value="SHIFT" variant="func" @press="handlePress" />
    <CalcButton label="MODE" value="MODE" variant="func" @press="handlePress" />
    <CalcButton label="|x|" value="|x|" variant="func" @press="handlePress" />
    <CalcButton label="x!" value="x!" variant="func" @press="handlePress" />

    <!-- Row 2 -->
    <CalcButton
      label="x²"
      value="x²"
      variant="func"
      shift-label="√x"
      :show-shift-label="shiftActive"
      @press="handlePress"
    />
    <CalcButton label="^" value="^" variant="func" @press="handlePress" />
    <CalcButton
      label="10^x"
      value="10^x"
      variant="func"
      shift-label="log"
      :show-shift-label="shiftActive"
      @press="handlePress"
    />
    <CalcButton
      label="e^x"
      value="e^x"
      variant="func"
      shift-label="ln"
      :show-shift-label="shiftActive"
      @press="handlePress"
    />

    <!-- Row 3 -->
    <CalcButton
      label="sin"
      value="sin"
      variant="func"
      shift-label="asin"
      :show-shift-label="shiftActive"
      @press="handlePress"
    />
    <CalcButton
      label="cos"
      value="cos"
      variant="func"
      shift-label="acos"
      :show-shift-label="shiftActive"
      @press="handlePress"
    />
    <CalcButton
      label="tan"
      value="tan"
      variant="func"
      shift-label="atan"
      :show-shift-label="shiftActive"
      @press="handlePress"
    />
    <CalcButton label="÷" value="÷" variant="op" @press="handlePress" />

    <!-- Row 4 -->
    <CalcButton
      label="sinh"
      value="sinh"
      variant="func"
      shift-label="asinh"
      :show-shift-label="shiftActive"
      @press="handlePress"
    />
    <CalcButton
      label="cosh"
      value="cosh"
      variant="func"
      shift-label="acosh"
      :show-shift-label="shiftActive"
      @press="handlePress"
    />
    <CalcButton
      label="tanh"
      value="tanh"
      variant="func"
      shift-label="atanh"
      :show-shift-label="shiftActive"
      @press="handlePress"
    />
    <CalcButton label="×" value="×" variant="op" @press="handlePress" />

    <!-- Row 5 -->
    <CalcButton label="(" value="(" variant="func" @press="handlePress" />
    <CalcButton label=")" value=")" variant="func" @press="handlePress" />
    <CalcButton label="%" value="%" variant="func" @press="handlePress" />
    <CalcButton label="−" value="−" variant="op" @press="handlePress" />

    <!-- Row 6 -->
    <CalcButton label="7" value="7" variant="number" @press="handlePress" />
    <CalcButton label="8" value="8" variant="number" @press="handlePress" />
    <CalcButton label="9" value="9" variant="number" @press="handlePress" />
    <CalcButton label="+" value="+" variant="op" @press="handlePress" />

    <!-- Row 7 -->
    <CalcButton label="4" value="4" variant="number" @press="handlePress" />
    <CalcButton label="5" value="5" variant="number" @press="handlePress" />
    <CalcButton label="6" value="6" variant="number" @press="handlePress" />
    <CalcButton label="π" value="π" variant="func" @press="handlePress" />

    <!-- Row 8 -->
    <CalcButton label="1" value="1" variant="number" @press="handlePress" />
    <CalcButton label="2" value="2" variant="number" @press="handlePress" />
    <CalcButton label="3" value="3" variant="number" @press="handlePress" />
    <CalcButton label="=" value="=" variant="primary" @press="handlePress" />

    <!-- Row 9 -->
    <CalcButton label="0" value="0" variant="number" @press="handlePress" />
    <CalcButton label="." value="." variant="number" @press="handlePress" />
    <CalcButton label="RAN#" value="RAN#" variant="func" @press="handlePress" />
    <CalcButton label="DEL" value="DEL" variant="danger" @press="handlePress" />

    <!-- Row 10 -->
    <CalcButton label="AC" value="AC" variant="warn" @press="handlePress" />
    <CalcButton label="ANS" value="ANS" variant="func" @press="handlePress" />
    <CalcButton label="EXP" value="e" variant="func" @press="handlePress" />
    <CalcButton label="e" value="e" variant="func" @press="handlePress" />
  </div>
</template>

<script setup lang="ts">
import CalcButton from './CalcButton.vue';

export interface Props {
  shiftActive?: boolean;
}

withDefaults(defineProps<Props>(), {
  shiftActive: false,
});

const emit = defineEmits<{
  press: [value: string];
}>();

function handlePress(value: string) {
  emit('press', value);
}
</script>

<style scoped>
.keypad-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 8px;
  padding: 16px;
  background: linear-gradient(to bottom, #2d3e3e 0%, #1a2525 100%);
  border-radius: 8px;
}
</style>
