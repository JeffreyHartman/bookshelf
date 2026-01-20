<script setup>
import { computed, onMounted } from 'vue'
import { useBookStore } from './stores/bookStore'

import UserSelect from './components/UserSelect.vue'
import RoomView from './components/RoomView.vue'
import Toast from './components/Toast.vue'

const store = useBookStore()

const familyName = computed(() => store.config?.familyName || 'Family Bookshelf')

onMounted(() => {
  store.fetchBooks()
})
</script>

<template>
  <div class="app">
    <header v-if="store.currentUser" class="header">
      <button type="button" class="ui-btn" @click="store.switchUser()">Switch User</button>
      <div class="family">{{ familyName }}</div>
      <div class="who" v-if="store.currentUserData">
        <span class="emoji" aria-hidden="true">{{ store.currentUserData.emoji }}</span>
        <span class="name">{{ store.currentUserData.displayName }}</span>
      </div>
      <div v-else class="who">&nbsp;</div>
    </header>

    <main class="main">
      <UserSelect v-if="!store.currentUser" />
      <RoomView v-else />
    </main>

    <Toast />
  </div>
</template>

<style scoped>
.app {
  min-height: 100vh;
}

.header {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 12px;
  padding: 16px 16px 10px;
}

.family {
  text-align: center;
  font-family: 'Crimson Pro', Georgia, serif;
  font-weight: 700;
  font-size: 26px;
  letter-spacing: 0.01em;
  color: rgba(43, 33, 25, 0.92);
  text-shadow: 0 1px 0 rgba(255, 255, 255, 0.5);
}

.who {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
  padding-right: 2px;
  color: rgba(43, 33, 25, 0.78);
  font-weight: 600;
}

.emoji {
  font-size: 18px;
}

.name {
  font-size: 14px;
}

.main {
  padding-bottom: 34px;
}

@media (max-width: 768px) {
  .header {
    grid-template-columns: auto 1fr auto;
  }

  .family {
    font-size: 20px;
  }
}
</style>
