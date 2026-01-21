<script setup>
import { onMounted, onBeforeUnmount, ref } from 'vue'

const props = defineProps({
  title: { type: String, default: '' }
})

const emit = defineEmits(['close'])

const panelRef = ref(null)

function onKeyDown(e) {
  if (e.key === 'Escape') emit('close')
}

function onBackdrop(e) {
  if (e.target === e.currentTarget) emit('close')
}

onMounted(() => {
  window.addEventListener('keydown', onKeyDown)
  window.setTimeout(() => {
    panelRef.value?.focus?.()
  }, 0)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeyDown)
})
</script>

<template>
  <div class="backdrop" @mousedown="onBackdrop">
    <div ref="panelRef" class="panel" tabindex="-1" role="dialog" aria-modal="true">
      <div class="header">
        <div class="head-left">
          <h2 class="title">{{ props.title }}</h2>
        </div>
        <button class="close" type="button" @click="emit('close')" aria-label="Close">×</button>
      </div>

      <div class="content">
        <slot />
      </div>
    </div>
  </div>
</template>

<style scoped>
.backdrop {
  position: fixed;
  inset: 0;
  z-index: 40;
  display: grid;
  place-items: center;
  padding: 18px;

  background: rgba(25, 18, 12, 0.36);
  backdrop-filter: blur(6px);

  animation: fadeIn 200ms ease-out;
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

.panel {
  width: min(640px, 100%);
  max-height: 100%;
  display: flex;
  flex-direction: column;
  border-radius: 18px;
  background: rgba(255, 250, 240, 0.92);
  border: 1px solid rgba(43, 33, 25, 0.18);
  box-shadow: 0 28px 70px rgba(0, 0, 0, 0.28);
  overflow: hidden;
  transform-origin: 50% 60%;
  animation: popIn 200ms ease-out;
  outline: none;
}

@keyframes popIn {
  from {
    transform: scale(0.96);
    opacity: 0.7;
  }
  to {
    transform: scale(1);
    opacity: 1;
  }
}

.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 14px 16px;
  border-bottom: 1px solid rgba(43, 33, 25, 0.12);
  background: linear-gradient(
    to bottom,
    rgba(255, 255, 255, 0.72),
    rgba(255, 255, 255, 0.0)
  );
}

.title {
  font-size: 22px;
}

.close {
  width: 40px;
  height: 40px;
  border-radius: 12px;
  border: 1px solid rgba(43, 33, 25, 0.16);
  background: rgba(255, 250, 240, 0.6);
  cursor: pointer;
  font-size: 24px;
  line-height: 1;
  opacity: 0.8;
  transition: opacity 160ms ease, transform 160ms ease;
}

.close:hover {
  opacity: 1;
  transform: translateY(-1px);
}

.content {
  padding: 16px;
  overflow-y: auto;
  flex: 1;
}

@media (max-width: 768px) {
  .backdrop {
    padding: 0;
  }

  .panel {
    width: 100%;
    height: 100%;
    border-radius: 0;
  }

  .content {
    padding: 14px;
  }
}
</style>
