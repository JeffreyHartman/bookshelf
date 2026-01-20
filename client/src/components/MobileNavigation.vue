<script setup>
const props = defineProps({
  currentRoom: { type: Number, required: true },
  totalRooms: { type: Number, required: true }
})

const emit = defineEmits(['navigate-to'])

const onNavigate = (target) => {
  if (target >= 0 && target < props.totalRooms) {
    emit('navigate-to', target)
  }
}
</script>

<template>
  <div class="mobile-nav">
    <!-- Left arrow -->
    <button
      type="button"
      class="nav-btn"
      :disabled="props.currentRoom === 0"
      @click="onNavigate(props.currentRoom - 1)"
      aria-label="Previous room"
    >
      <svg class="nav-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M15 18L9 12L15 6"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </svg>
    </button>

    <!-- Dot indicators -->
    <div class="dots">
      <button
        v-for="i in props.totalRooms"
        :key="i"
        type="button"
        class="dot"
        :class="{ active: i - 1 === props.currentRoom }"
        @click="onNavigate(i - 1)"
        :aria-label="`Go to room ${i}`"
        :aria-current="i - 1 === props.currentRoom ? 'page' : undefined"
      ></button>
    </div>

    <!-- Right arrow -->
    <button
      type="button"
      class="nav-btn"
      :disabled="props.currentRoom === props.totalRooms - 1"
      @click="onNavigate(props.currentRoom + 1)"
      aria-label="Next room"
    >
      <svg class="nav-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M9 18L15 12L9 6"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </svg>
    </button>
  </div>
</template>

<style scoped>
.mobile-nav {
  display: none;
  position: fixed;
  bottom: 16px;
  left: 16px;
  right: 16px;
  height: 56px;
  align-items: center;
  justify-content: space-between;
  padding: 0 8px;
  z-index: 30;
  background: rgba(255, 250, 240, 0.85);
  border: 1px solid rgba(43, 33, 25, 0.15);
  border-radius: 16px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.18);
  backdrop-filter: blur(8px);
}

@media (max-width: 768px) {
  .mobile-nav {
    display: flex;
  }
}

.nav-btn {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  border: 1.5px solid rgba(43, 33, 25, 0.15);
  background: rgba(255, 250, 240, 0.6);
  cursor: pointer;
  transition: all 180ms ease;
  display: flex;
  align-items: center;
  justify-content: center;
  color: rgba(43, 33, 25, 0.7);
  flex-shrink: 0;
}

.nav-btn:active:not(:disabled) {
  transform: scale(0.95);
  background: rgba(255, 250, 240, 0.9);
}

.nav-btn:disabled {
  opacity: 0.3;
  cursor: default;
}

.nav-icon {
  width: 24px;
  height: 24px;
}

.dots {
  display: flex;
  gap: 10px;
  align-items: center;
  justify-content: center;
  flex: 1;
}

.dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  border: 1.5px solid rgba(43, 33, 25, 0.25);
  background: rgba(43, 33, 25, 0.15);
  cursor: pointer;
  padding: 0;
  transition: all 200ms ease;
}

.dot:active {
  transform: scale(0.9);
}

.dot.active {
  width: 12px;
  height: 12px;
  background: rgba(46, 74, 63, 0.8);
  border-color: rgba(46, 74, 63, 0.5);
  box-shadow: 0 0 0 3px rgba(46, 74, 63, 0.2);
}
</style>
