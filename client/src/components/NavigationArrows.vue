<script setup>
const props = defineProps({
  hasLeftRoom: { type: Boolean, default: false },
  hasRightRoom: { type: Boolean, default: false }
})

const emit = defineEmits(['navigate-left', 'navigate-right'])
</script>

<template>
  <div class="arrows">
    <button
      type="button"
      class="arrow left"
      :class="{ hidden: !props.hasLeftRoom }"
      :disabled="!props.hasLeftRoom"
      aria-label="Previous room"
      @click="emit('navigate-left')"
    >
      <span class="chev">‹</span>
    </button>

    <button
      type="button"
      class="arrow right"
      :class="{ hidden: !props.hasRightRoom }"
      :disabled="!props.hasRightRoom"
      aria-label="Next room"
      @click="emit('navigate-right')"
    >
      <span class="chev">›</span>
    </button>
  </div>
</template>

<style scoped>
.arrows {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.arrow {
  pointer-events: auto;
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 56px;
  height: 56px;
  border-radius: 999px;
  border: 1px solid rgba(43, 33, 25, 0.18);
  background: rgba(255, 250, 240, 0.62);
  box-shadow: 0 18px 44px rgba(0, 0, 0, 0.18);
  backdrop-filter: blur(6px);
  cursor: pointer;
  opacity: 0;
  transition: opacity 200ms ease, transform 200ms ease;
}

.arrow:disabled {
  opacity: 0.25;
  cursor: default;
}

.arrow.left {
  left: 14px;
}

.arrow.right {
  right: 14px;
}

.chev {
  display: inline-block;
  font-family: 'Crimson Pro', Georgia, serif;
  font-size: 44px;
  line-height: 1;
  color: rgba(43, 33, 25, 0.7);
  transform: translateY(-2px);
}

.hidden {
  display: none;
}

@media (hover: hover) {
  .arrows:hover .arrow:not(:disabled) {
    opacity: 1;
  }
}

@media (max-width: 768px) {
  .arrow {
    opacity: 1;
  }
}
</style>
