<script setup>
import { computed } from 'vue'
import { useBookStore } from '../stores/bookStore'

const props = defineProps({
  book: { type: Object, required: true }
})

const emit = defineEmits(['open'])

const store = useBookStore()

const authorEmoji = computed(() => {
  const u = store.config?.users?.find((x) => x.id === props.book.author)
  return u?.emoji || '📌'
})

const randomRotation = computed(() => {
  // Stable-ish per book id, keeps it "organic".
  const seed = String(props.book.id || '0')
  let h = 0
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) >>> 0
  const n = (h % 2001) / 1000 - 1
  return n.toFixed(2)
})

const randomHeight = computed(() => {
  const seed = String(props.book.id || '0')
  let h = 0
  for (let i = 0; i < seed.length; i++) h = (h * 17 + seed.charCodeAt(i)) >>> 0
  const px = 178 + (h % 38)
  return `${px}px`
})

const titleColor = computed(() => {
  // crude luminance check to pick light/dark title color
  const hex = String(props.book.spineColor || '#8B4513').replace('#', '')
  if (hex.length !== 6) return '#F5F5DC'
  const r = parseInt(hex.slice(0, 2), 16)
  const g = parseInt(hex.slice(2, 4), 16)
  const b = parseInt(hex.slice(4, 6), 16)
  const l = 0.2126 * r + 0.7152 * g + 0.0722 * b
  return l > 150 ? '#2b2119' : '#F5F5DC'
})
</script>

<template>
  <button
    type="button"
    class="book"
    :style="{
      '--spine': book.spineColor,
      '--rot': randomRotation,
      '--h': randomHeight,
      '--title': titleColor
    }"
    @click="emit('open', book)"
  >
    <div class="title" :title="book.title">{{ book.title }}</div>
    <div class="author" aria-hidden="true">{{ authorEmoji }}</div>
  </button>
</template>

<style scoped>
.book {
  width: var(--book-w, 80px);
  height: var(--h, 200px);
  background: var(--spine);
  position: relative;
  border: 0;
  padding: 0;
  margin: 0;
  border-radius: 8px;

  /* 3D depth effect */
  box-shadow:
    2px 0 5px rgba(0, 0, 0, 0.18),
    inset -2px 0 3px rgba(0, 0, 0, 0.1),
    inset 2px 0 3px rgba(255, 255, 255, 0.22);

  /* Lighting gradient */
  background-image: linear-gradient(
    135deg,
    rgba(255, 255, 255, 0.12) 0%,
    transparent 48%,
    rgba(0, 0, 0, 0.12) 100%
  );

  border-left: 3px solid rgba(0, 0, 0, 0.3);
  border-right: 1px solid rgba(210, 180, 140, 0.62);

  transform: rotate(calc(var(--rot) * 1deg));
  transition: transform 200ms ease, box-shadow 200ms ease, filter 200ms ease;

  cursor: pointer;
  color: inherit;
}

.book:hover {
  transform: translateY(-8px) rotate(calc(var(--rot) * 1deg));
  box-shadow:
    2px 2px 10px rgba(0, 0, 0, 0.26),
    inset -2px 0 3px rgba(0, 0, 0, 0.1),
    inset 2px 0 3px rgba(255, 255, 255, 0.28);
  filter: brightness(1.03);
}

.title {
  writing-mode: vertical-rl;
  text-orientation: mixed;
  font-family: 'Crimson Pro', Georgia, serif;
  font-weight: 700;
  color: var(--title);
  font-size: 14px;
  letter-spacing: 0.05em;
  text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.35);
  padding: 12px 8px;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  height: 100%;
}

.author {
  position: absolute;
  bottom: 8px;
  left: 50%;
  transform: translateX(-50%);
  font-size: 16px;
  line-height: 1;
  filter: drop-shadow(0 2px 2px rgba(0, 0, 0, 0.25));
}

@media (max-width: 768px) {
  .book {
    border-radius: 6px;
    border-left-width: 2px;
  }

  .title {
    font-size: 11px;
    padding: 8px 6px;
    letter-spacing: 0.03em;
  }

  .author {
    font-size: 12px;
    bottom: 6px;
  }
}
</style>
