<script setup>
import { useBookStore } from '../stores/bookStore'

const store = useBookStore()

function typeLabel(t) {
  if (t === 'success') return 'Success'
  if (t === 'error') return 'Error'
  return 'Info'
}
</script>

<template>
  <div class="toast-host" aria-live="polite" aria-atomic="true">
    <TransitionGroup name="toast" tag="div">
      <div
        v-for="t in store.toasts"
        :key="t.id"
        class="toast"
        :class="`is-${t.type}`"
        role="status"
      >
        <div class="toast-top">
          <div class="toast-type">{{ typeLabel(t.type) }}</div>
          <button class="toast-close" type="button" @click="store.dismissToast(t.id)">×</button>
        </div>
        <div class="toast-msg">{{ t.message }}</div>
      </div>
    </TransitionGroup>
  </div>
</template>

<style scoped>
.toast-host {
  position: fixed;
  top: 16px;
  right: 16px;
  z-index: 50;
  width: min(360px, calc(100vw - 32px));
}

.toast {
  border-radius: 14px;
  padding: 12px 12px;
  margin-bottom: 10px;
  background: rgba(255, 250, 240, 0.82);
  border: 1px solid rgba(43, 33, 25, 0.16);
  box-shadow: 0 18px 40px rgba(0, 0, 0, 0.18);
  backdrop-filter: blur(6px);
}

.toast.is-success {
  border-color: rgba(46, 74, 63, 0.28);
}

.toast.is-error {
  border-color: rgba(122, 28, 28, 0.28);
}

.toast-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.toast-type {
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: rgba(43, 33, 25, 0.7);
}

.toast-msg {
  margin-top: 6px;
  color: rgba(43, 33, 25, 0.82);
  font-size: 13px;
  line-height: 1.35;
}

.toast-close {
  border: 0;
  background: transparent;
  cursor: pointer;
  font-size: 22px;
  line-height: 1;
  opacity: 0.6;
  padding: 0 2px;
}

.toast-close:hover {
  opacity: 0.9;
}

.toast-enter-active,
.toast-leave-active {
  transition: transform 220ms ease, opacity 220ms ease;
}

.toast-enter-from,
.toast-leave-to {
  transform: translateY(-8px);
  opacity: 0;
}
</style>
