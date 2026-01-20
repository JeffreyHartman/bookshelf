<script setup>
import { computed } from 'vue'
import BookSpine from './BookSpine.vue'
import EmptySlot from './EmptySlot.vue'

const props = defineProps({
  roomIndex: { type: Number, required: true },
  shelfIndex: { type: Number, required: true },
  slots: { type: Number, required: true },
  books: { type: Array, required: true }
})

const emit = defineEmits(['open-book', 'add-book'])

const booksBySlot = computed(() => {
  const map = new Map()
  for (const b of props.books) map.set(b.slotIndex, b)
  return map
})
</script>

<template>
  <div class="row">
    <div class="books" :style="{ '--slots': String(props.slots) }">
      <div v-for="i in props.slots" :key="i" class="slot-wrap">
        <BookSpine
          v-if="booksBySlot.get(i - 1)"
          :book="booksBySlot.get(i - 1)"
          @open="(b) => emit('open-book', b)"
        />
        <EmptySlot
          v-else
          :room-index="props.roomIndex"
          :shelf-index="props.shelfIndex"
          :slot-index="i - 1"
          @add="(pos) => emit('add-book', pos)"
        />
      </div>
    </div>

    <div class="plank" aria-hidden="true"></div>
  </div>
</template>

<style scoped>
.row {
  width: 100%;
}

.books {
  display: flex;
  align-items: flex-end;
  justify-content: center;
  gap: 3px;
  padding: 10px 12px 0;
  min-height: 230px;

  --book-w: 80px;
  --slot-h: 200px;
}

.slot-wrap {
  display: flex;

  align-items: flex-end;
}

.plank {
  height: 14px;
  width: 100%;
  border-radius: 2px;

  background:
    linear-gradient(to bottom, #654321 0%, #8b4513 20%, #a0522d 50%, #8b4513 80%, #654321 100%),
    repeating-linear-gradient(
      90deg,
      rgba(0, 0, 0, 0.05) 0px,
      transparent 2px,
      transparent 4px,
      rgba(0, 0, 0, 0.05) 6px
    );

  box-shadow:
    0 3px 8px rgba(0, 0, 0, 0.28),
    inset 0 1px 0 rgba(255, 255, 255, 0.2);

  position: relative;
}

.plank::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 1px;
  background: rgba(255, 255, 255, 0.25);
}

@media (max-width: 1024px) {
  .books {
    padding: 10px 10px 0;
    --book-w: 72px;
  }
}

@media (max-width: 768px) {
  .row {
    overflow: hidden;
  }

  .books {
    justify-content: flex-start;
    overflow-x: auto;
    overflow-y: hidden;
    padding: 10px 8px 8px;
    --book-w: 52px;
    --slot-h: 170px;
    min-height: 190px;
    gap: 2px;
  }

  .slot-wrap {
    flex-shrink: 0;
  }

  .books::-webkit-scrollbar {
    height: 6px;
  }
  .books::-webkit-scrollbar-track {
    background: transparent;
  }
  .books::-webkit-scrollbar-thumb {
    background: rgba(43, 33, 25, 0.22);
    border-radius: 999px;
  }
}
</style>
