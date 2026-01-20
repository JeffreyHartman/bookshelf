<script setup>
import { computed } from 'vue'
import { useBookStore } from '../stores/bookStore'
import ShelfRow from './ShelfRow.vue'

const props = defineProps({
  roomIndex: { type: Number, required: true },
  books: { type: Array, required: true }
})

const emit = defineEmits(['open-book', 'add-book'])

const store = useBookStore()

const shelfCount = computed(() => store.config?.shelfCount ?? 3)
const slotsPerShelf = computed(() => store.config?.slotsPerShelf ?? 6)

const booksForShelf = (shelfIndex) =>
  props.books.filter((b) => b.shelfIndex === shelfIndex)
</script>

<template>
  <div class="shelf">
    <div class="frame">
      <ShelfRow
        v-for="shelfIndex in shelfCount"
        :key="shelfIndex"
        :room-index="props.roomIndex"
        :shelf-index="shelfIndex - 1"
        :slots="slotsPerShelf"
        :books="booksForShelf(shelfIndex - 1)"
        @open-book="(b) => emit('open-book', b)"
        @add-book="(pos) => emit('add-book', pos)"
      />
    </div>
  </div>
</template>

<style scoped>
.shelf {
  width: min(1120px, 100%);
  margin: 0 auto;
  padding: 18px 14px 26px;
}

.frame {
  border-radius: 18px;
  padding: 16px 14px;
  background: rgba(255, 250, 240, 0.35);
  border: 1px solid rgba(43, 33, 25, 0.12);
  box-shadow: 0 18px 46px rgba(0, 0, 0, 0.16);
  backdrop-filter: blur(6px);
  display: grid;
  gap: 14px;
}

@media (max-width: 768px) {
  .shelf {
    width: 100%;
    padding: 8px 10px 90px;
  }
  .frame {
    padding: 8px 6px;
    border-radius: 12px;
    gap: 8px;
    overflow: hidden;
  }
}
</style>
