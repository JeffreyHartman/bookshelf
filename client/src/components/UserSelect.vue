<script setup>
import { computed } from 'vue'
import { useBookStore } from '../stores/bookStore'

const store = useBookStore()

const users = computed(() => store.config?.users || [])

function pick(userId) {
  store.setCurrentUser(userId)
  store.showToast(`Welcome, ${users.value.find((u) => u.id === userId)?.displayName || ''}!`, 'success')
}
</script>

<template>
  <div class="wrap">
    <div class="panel ui-card">
      <h1 class="title">Who's reading today?</h1>
      <p class="subtitle">Pick a chair by the shelf.</p>

      <div v-if="store.loading && !store.config" class="loading">Loading the library...</div>
      <div v-else class="grid">
        <button
          v-for="u in users"
          :key="u.id"
          type="button"
          class="user-card"
          @click="pick(u.id)"
        >
          <div class="emoji">{{ u.emoji }}</div>
          <div class="name">{{ u.displayName }}</div>
          <div class="hint">Tap to enter</div>
        </button>
      </div>

      <div v-if="store.error" class="error">
        <div class="error-title">Couldn't load the bookshelf.</div>
        <button type="button" class="ui-btn" @click="store.fetchBooks()">Retry</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.wrap {
  min-height: 100vh;
  display: grid;
  place-items: center;
  padding: 24px;
}

.panel {
  width: min(740px, 100%);
  padding: 28px;
  position: relative;
  overflow: hidden;
}

.panel::before {
  content: '';
  position: absolute;
  inset: -30% -30% auto -30%;
  height: 240px;
  background: radial-gradient(circle at 40% 40%, rgba(255, 255, 255, 0.8), rgba(255, 255, 255, 0));
  transform: rotate(-6deg);
  pointer-events: none;
}

.title {
  font-size: 42px;
  line-height: 1.05;
}

.subtitle {
  margin-top: 6px;
  color: rgba(43, 33, 25, 0.72);
}

.loading {
  margin-top: 18px;
  color: rgba(43, 33, 25, 0.75);
}

.grid {
  margin-top: 22px;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
}

.user-card {
  border: 1px solid rgba(43, 33, 25, 0.16);
  background: rgba(255, 250, 240, 0.72);
  border-radius: 18px;
  padding: 18px 16px;
  cursor: pointer;
  text-align: left;
  transition: transform 160ms ease, box-shadow 160ms ease, border-color 160ms ease;
  box-shadow: 0 10px 22px rgba(0, 0, 0, 0.14);
}

.user-card:hover {
  transform: translateY(-2px);
  border-color: rgba(46, 74, 63, 0.3);
  box-shadow: 0 14px 30px rgba(0, 0, 0, 0.18);
}

.emoji {
  font-size: 34px;
  line-height: 1;
}

.name {
  margin-top: 10px;
  font-family: 'Crimson Pro', Georgia, serif;
  font-weight: 700;
  font-size: 22px;
}

.hint {
  margin-top: 3px;
  color: rgba(43, 33, 25, 0.62);
  font-size: 13px;
}

.error {
  margin-top: 18px;
  padding: 14px;
  border-radius: 14px;
  border: 1px solid rgba(122, 28, 28, 0.22);
  background: rgba(255, 250, 240, 0.65);
}

.error-title {
  font-weight: 700;
  color: #7a1c1c;
  margin-bottom: 10px;
}

@media (max-width: 720px) {
  .title {
    font-size: 34px;
  }
  .grid {
    grid-template-columns: 1fr;
  }
}
</style>
