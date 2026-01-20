<script setup>
const props = defineProps({
  roomIndex: { type: Number, required: true },
  shelfIndex: { type: Number, required: true },
  slotIndex: { type: Number, required: true }
})

const emit = defineEmits(['add'])
</script>

<template>
  <button
    type="button"
    class="slot"
    @click="emit('add', { roomIndex: props.roomIndex, shelfIndex: props.shelfIndex, slotIndex: props.slotIndex })"
    aria-label="Add a new book"
  >
    <div class="icon">+</div>
  </button>
</template>

<style scoped>
.slot {
  width: var(--book-w, 80px);
  height: var(--slot-h, 200px);
  border: 2px dashed rgba(139, 69, 19, 0.2);
  background: rgba(245, 245, 220, 0.05);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 250ms ease;
  border-radius: 10px;
  padding: 0;
}

.slot:hover {
  background: rgba(245, 245, 220, 0.3);
  border-color: rgba(139, 69, 19, 0.4);
  box-shadow: inset 0 0 20px rgba(255, 255, 255, 0.3);
}

.icon {
  font-size: 34px;
  color: rgba(139, 69, 19, 0.3);
  font-family: 'Crimson Pro', Georgia, serif;
  transition: all 250ms ease;
  transform: translateY(-2px);
}

.slot:hover .icon {
  opacity: 0.75;
  transform: translateY(-2px) scale(1.1);
  color: rgba(139, 69, 19, 0.55);
}

@media (max-width: 768px) {
  .slot {
    border-radius: 6px;
    border-width: 1.5px;
  }

  .icon {
    font-size: 24px;
  }
}
</style>
