<script setup>
const props = defineProps({
  hasLeftRoom: { type: Boolean, default: false },
  hasRightRoom: { type: Boolean, default: false }
})

const emit = defineEmits(['navigate-left', 'navigate-right'])
</script>

<template>
  <div class="arrows-wrap">
    <button
      type="button"
      class="arrow left"
      :disabled="!props.hasLeftRoom"
      aria-label="Previous room"
      @click="emit('navigate-left')"
    >
      <svg class="arrow-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M10 4L2 12M2 12L10 20M2 12H18C20.2091 12 22 10.2091 22 8V8"
          stroke="currentColor"
          stroke-width="1.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </svg>
    </button>

    <button
      type="button"
      class="arrow right"
      :disabled="!props.hasRightRoom"
      aria-label="Next room"
      @click="emit('navigate-right')"
    >
      <svg class="arrow-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M14 4L22 12M22 12L14 20M22 12H6C3.79086 12 2 10.2091 2 8V8"
          stroke="currentColor"
          stroke-width="1.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </svg>
    </button>
  </div>
</template>

<style scoped>
.arrows-wrap {
  position: absolute;
  inset: 0;
  pointer-events: none;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 20px;
}

.arrow {
  pointer-events: auto;
  width: 56px;
  height: 56px;
  border-radius: 12px;
  border: 1.5px solid rgba(43, 33, 25, 0.22);
  background: rgba(255, 250, 240, 0.68);
  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.16);
  cursor: pointer;
  color: rgba(43, 33, 25, 0.72);
  transition: all 200ms cubic-bezier(0.34, 1.56, 0.64, 1);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.arrow:hover:not(:disabled) {
  transform: scale(1.08) translateY(-2px);
  background: rgba(255, 250, 240, 0.88);
  border-color: rgba(46, 74, 63, 0.35);
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.2);
  color: rgba(46, 74, 63, 0.85);
}

.arrow:disabled {
  opacity: 0.35;
  cursor: default;
}

.arrow-icon {
  width: 28px;
  height: 28px;
  stroke-width: 1.5;
}

@media (max-width: 768px) {
  .arrows-wrap {
    padding: 0 12px;
  }

  .arrow {
    width: 48px;
    height: 48px;
  }

  .arrow-icon {
    width: 24px;
    height: 24px;
  }
}
</style>
