<template>
  <button
    :class="['calc-button', `variant-${variant}`, { pressed: isPressed, shifted: showShiftLabel }]"
    @click="handleClick"
    @mousedown="isPressed = true"
    @mouseup="isPressed = false"
    @mouseleave="isPressed = false"
    @touchstart.prevent="isPressed = true"
    @touchend.prevent="handleTouchEnd"
  >
    <span v-if="shiftLabel && showShiftLabel" class="shift-label">{{ shiftLabel }}</span>
    <span class="main-label">{{ label }}</span>
  </button>
</template>

<script setup lang="ts">
import { ref } from 'vue';

export interface Props {
  label: string;
  value: string;
  variant?: 'number' | 'func' | 'op' | 'primary' | 'warn' | 'danger';
  shiftLabel?: string;
  showShiftLabel?: boolean;
}

let props = withDefaults(defineProps<Props>(), {
  variant: 'func',
  shiftLabel: '',
  showShiftLabel: false,
});

const emit = defineEmits<{
  press: [value: string];
}>();

const isPressed = ref(false);

function handleClick() {
  emit('press', props.value);
}

function handleTouchEnd() {
  isPressed.value = false;
  emit('press', props.value);
}
</script>

<style scoped>
.calc-button {
  position: relative;
  min-width: 60px;
  min-height: 44px;
  padding: 8px 12px;
  border: none;
  border-radius: 6px;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  user-select: none;
  transition: all 0.1s ease;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.2);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2px;
}

.calc-button:active,
.calc-button.pressed {
  transform: translateY(1px);
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.2), inset 0 1px 0 rgba(0, 0, 0, 0.1);
}

.shift-label {
  font-size: 9px;
  font-weight: 600;
  color: #ff6b00;
  text-transform: uppercase;
}

.main-label {
  font-size: 14px;
}

/* Variants */
.variant-number {
  background: linear-gradient(to bottom, #ffffff 0%, #f0f0f0 100%);
  color: #2c3e50;
  border: 1px solid #ddd;
}

.variant-number:hover {
  background: linear-gradient(to bottom, #f8f8f8 0%, #e8e8e8 100%);
}

.variant-func {
  background: linear-gradient(to bottom, #4a5568 0%, #2d3748 100%);
  color: #ffffff;
  border: 1px solid #1a202c;
}

.variant-func:hover {
  background: linear-gradient(to bottom, #5a6678 0%, #3d4758 100%);
}

.variant-op {
  background: linear-gradient(to bottom, #3b82f6 0%, #2563eb 100%);
  color: #ffffff;
  border: 1px solid #1d4ed8;
  font-size: 18px;
  font-weight: 600;
}

.variant-op:hover {
  background: linear-gradient(to bottom, #4b92ff 0%, #3573f5 100%);
}

.variant-primary {
  background: linear-gradient(to bottom, #ef4444 0%, #dc2626 100%);
  color: #ffffff;
  border: 1px solid #b91c1c;
  font-size: 18px;
  font-weight: 700;
}

.variant-primary:hover {
  background: linear-gradient(to bottom, #ff5454 0%, #ec3636 100%);
}

.variant-warn {
  background: linear-gradient(to bottom, #f59e0b 0%, #d97706 100%);
  color: #ffffff;
  border: 1px solid #b45309;
  font-weight: 600;
}

.variant-warn:hover {
  background: linear-gradient(to bottom, #ffae1b 0%, #e98716 100%);
}

.variant-danger {
  background: linear-gradient(to bottom, #f59e0b 0%, #ea580c 100%);
  color: #ffffff;
  border: 1px solid #c2410c;
  font-weight: 600;
}

.variant-danger:hover {
  background: linear-gradient(to bottom, #ffae1b 0%, #fa681c 100%);
}
</style>
