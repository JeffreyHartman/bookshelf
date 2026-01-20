<script setup>
import { onMounted, onBeforeUnmount, ref, computed, watch } from 'vue'
import { useBookStore } from '../stores/bookStore'
import NavigationArrows from './NavigationArrows.vue'
import MobileNavigation from './MobileNavigation.vue'
import Bookshelf from './Bookshelf.vue'
import BookModal from './BookModal.vue'
import NewBookForm from './NewBookForm.vue'

const store = useBookStore()

const currentRoomIndex = ref(0)

const selectedBook = ref(null)
const showNewBook = ref(false)
const newBookPosition = ref(null)

const totalRooms = computed(() => store.totalRooms)

const hasLeftRoom = computed(() => currentRoomIndex.value > 0)
const hasRightRoom = computed(() => currentRoomIndex.value < totalRooms.value - 1)

const roomBooks = computed(() => store.getBooksByRoom(currentRoomIndex.value))

function navigateTo(roomIndex) {
  if (roomIndex >= 0 && roomIndex < totalRooms.value) {
    currentRoomIndex.value = roomIndex
  }
}

function navigateLeft() {
  if (!hasLeftRoom.value) return
  currentRoomIndex.value -= 1
}

function navigateRight() {
  if (!hasRightRoom.value) return
  currentRoomIndex.value += 1
}

function onKeyDown(e) {
  if (e.key === 'ArrowLeft') navigateLeft()
  if (e.key === 'ArrowRight') navigateRight()
}

function openBook(book) {
  selectedBook.value = book
}

function closeBook() {
  selectedBook.value = null
}

function openNewBook(pos) {
  newBookPosition.value = pos
  showNewBook.value = true
}

function closeNewBook() {
  showNewBook.value = false
  newBookPosition.value = null
}

watch(totalRooms, (n) => {
  if (currentRoomIndex.value > n - 1) currentRoomIndex.value = n - 1
})

onMounted(() => {
  window.addEventListener('keydown', onKeyDown)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeyDown)
})
</script>

<template>
  <div class="room">
    <div class="top">
      <div class="room-indicator">Room {{ currentRoomIndex + 1 }} of {{ totalRooms }}</div>
    </div>

    <div class="stage">
      <NavigationArrows
        v-if="totalRooms > 1"
        :has-left-room="hasLeftRoom"
        :has-right-room="hasRightRoom"
        @navigate-left="navigateLeft"
        @navigate-right="navigateRight"
      />

      <Transition name="room-slide" mode="out-in">
        <Bookshelf
          :key="currentRoomIndex"
          :room-index="currentRoomIndex"
          :books="roomBooks"
          @open-book="openBook"
          @add-book="openNewBook"
        />
      </Transition>
    </div>

    <MobileNavigation
      v-if="totalRooms > 1"
      :current-room="currentRoomIndex"
      :total-rooms="totalRooms"
      @navigate-to="navigateTo"
    />

    <BookModal v-if="selectedBook" :book="selectedBook" @close="closeBook" />

    <NewBookForm
      v-if="showNewBook"
      :room-index="newBookPosition?.roomIndex"
      :shelf-index="newBookPosition?.shelfIndex"
      :slot-index="newBookPosition?.slotIndex"
      @close="closeNewBook"
    />
  </div>
</template>

<style scoped>
.room {
  position: relative;
}

.top {
  display: flex;
  justify-content: center;
  padding: 12px 12px 6px;
}

.room-indicator {
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: rgba(43, 33, 25, 0.65);
  background: rgba(255, 250, 240, 0.45);
  border: 1px solid rgba(43, 33, 25, 0.12);
  border-radius: 999px;
  padding: 8px 12px;
}

.stage {
  position: relative;
  overflow: hidden;
}

.room-slide-enter-active,
.room-slide-leave-active {
  transition: transform 350ms cubic-bezier(0.34, 1.56, 0.64, 1), opacity 350ms ease;
}

.room-slide-enter-from {
  transform: translateX(120px);
  opacity: 0;
}

.room-slide-leave-to {
  transform: translateX(-120px);
  opacity: 0;
}
</style>
