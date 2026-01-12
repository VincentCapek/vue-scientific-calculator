<template>
  <div class="display-panel">
    <div class="display-header">
      <span class="mode-indicator">{{ mode }}</span>
      <span class="shift-indicator" :class="{ active: shiftActive }">SHIFT</span>
    </div>
    <div class="display-expression" v-if="expression">{{ expression }}</div>
    <div class="display-value">{{ value }}</div>
  </div>
</template>

<script setup lang="ts">
export interface Props {
  mode: 'DEG' | 'RAD';
  value: string;
  expression?: string;
  shiftActive?: boolean;
}

withDefaults(defineProps<Props>(), {
  expression: '',
  shiftActive: false,
});
</script>

<style scoped>
.display-panel {
  background: linear-gradient(to bottom, #c9d6b5 0%, #b5c99a 100%);
  border: 3px solid #6b7a5e;
  border-radius: 8px;
  padding: 16px;
  min-height: 100px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  box-shadow: inset 0 2px 8px rgba(0, 0, 0, 0.15);
  font-family: 'Courier New', monospace;
}

.display-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 11px;
  font-weight: bold;
  color: #2d3e2e;
}

.mode-indicator {
  padding: 2px 6px;
  background: rgba(45, 62, 46, 0.1);
  border-radius: 3px;
}

.shift-indicator {
  padding: 2px 6px;
  border-radius: 3px;
  opacity: 0.3;
  transition: opacity 0.2s ease;
}

.shift-indicator.active {
  opacity: 1;
  background: rgba(255, 107, 0, 0.2);
  color: #ff6b00;
}

.display-expression {
  font-size: 13px;
  color: #4a5d4a;
  min-height: 16px;
  overflow-x: auto;
  overflow-y: hidden;
  white-space: nowrap;
  text-align: right;
}

.display-expression::-webkit-scrollbar {
  height: 3px;
}

.display-expression::-webkit-scrollbar-thumb {
  background: #6b7a5e;
  border-radius: 2px;
}

.display-value {
  font-size: 28px;
  font-weight: bold;
  color: #1a2b1a;
  text-align: right;
  overflow-x: auto;
  overflow-y: hidden;
  white-space: nowrap;
  letter-spacing: 1px;
}

.display-value::-webkit-scrollbar {
  height: 4px;
}

.display-value::-webkit-scrollbar-thumb {
  background: #6b7a5e;
  border-radius: 2px;
}
</style>
