<script setup>
import { computed, reactive, ref, watch } from 'vue'
import { useBookStore } from '../stores/bookStore'
import ModalShell from './ModalShell.vue'

const props = defineProps({
  book: { type: Object, required: true }
})

const emit = defineEmits(['close'])

const store = useBookStore()

const isAuthor = computed(() => props.book.author === store.currentUser)

const authorLabel = computed(() => {
  const u = store.config?.users?.find((x) => x.id === props.book.author)
  return u ? `${u.emoji} ${u.displayName}` : props.book.author
})

const categoryLabel = computed(() => {
  const c = store.categoryOptions.find((x) => x.id === props.book.category)
  return c ? `${c.emoji} ${c.label}` : props.book.category
})

const createdAtLabel = computed(() => {
  if (!props.book.createdAt) return ''
  const d = new Date(props.book.createdAt)
  if (Number.isNaN(d.valueOf())) return String(props.book.createdAt)
  return d.toLocaleString()
})

const editMode = ref(false)
const saving = ref(false)

const edit = reactive({
  title: '',
  category: '',
  content: '',
  spineColor: ''
})

const errors = reactive({
  title: '',
  category: '',
  content: ''
})

watch(
  () => props.book,
  (b) => {
    editMode.value = false
    edit.title = b.title
    edit.category = b.category
    edit.content = b.content
    edit.spineColor = b.spineColor
  },
  { immediate: true }
)

function validate() {
  errors.title = ''
  errors.category = ''
  errors.content = ''

  const t = String(edit.title || '').trim()
  if (!t) errors.title = 'Title is required'
  else if (t.length > 50) errors.title = 'Title must be 50 characters or fewer'

  if (!edit.category) errors.category = 'Please select a category'

  const c = String(edit.content || '')
  if (!c.trim()) errors.content = 'Content is required'
  else if (c.length > 5000) errors.content = 'Content must be 5000 characters or fewer'

  return !errors.title && !errors.category && !errors.content
}

async function save() {
  if (!validate()) return

  saving.value = true
  try {
    await store.updateBook(props.book.id, {
      title: edit.title.trim(),
      category: edit.category,
      content: edit.content,
      spineColor: edit.spineColor
    })

    editMode.value = false
  } finally {
    saving.value = false
  }
}

async function remove() {
  const ok = window.confirm('Delete this book? This cannot be undone.')
  if (!ok) return

  saving.value = true
  try {
    await store.deleteBook(props.book.id)
    emit('close')
  } finally {
    saving.value = false
  }
}
</script>

<template>
  <ModalShell :title="props.book.title" @close="emit('close')">
    <div class="meta">
      <div class="badge">{{ authorLabel }}</div>
      <div class="badge">{{ categoryLabel }}</div>
      <div v-if="createdAtLabel" class="date">Added {{ createdAtLabel }}</div>
    </div>

    <div v-if="!editMode" class="read">
      <div class="content">{{ props.book.content }}</div>

      <div v-if="isAuthor" class="actions">
        <button type="button" class="ui-btn" @click="editMode = true">Edit</button>
        <button type="button" class="ui-btn danger" @click="remove" :disabled="saving">
          Delete
        </button>
      </div>
    </div>

    <form v-else class="edit" @submit.prevent="save">
      <div class="field">
        <label class="ui-label" for="title">Title</label>
        <input id="title" v-model="edit.title" class="ui-field" maxlength="50" />
        <div v-if="errors.title" class="ui-error">{{ errors.title }}</div>
      </div>

      <div class="field">
        <label class="ui-label" for="category">Category</label>
        <select id="category" v-model="edit.category" class="ui-field">
          <option v-for="c in store.categoryOptions" :key="c.id" :value="c.id">
            {{ c.emoji }} {{ c.label }}
          </option>
        </select>
        <div v-if="errors.category" class="ui-error">{{ errors.category }}</div>
      </div>

      <div class="field">
        <label class="ui-label" for="content">Content</label>
        <textarea id="content" v-model="edit.content" class="ui-field" rows="7" maxlength="5000"></textarea>
        <div v-if="errors.content" class="ui-error">{{ errors.content }}</div>
      </div>

      <div class="field">
        <label class="ui-label">Spine Color</label>
        <div class="swatches">
          <button
            v-for="c in store.spineColorOptions"
            :key="c"
            type="button"
            class="swatch"
            :class="{ selected: edit.spineColor === c }"
            :style="{ background: c }"
            @click="edit.spineColor = c"
          ></button>
        </div>
      </div>

      <div class="actions">
        <button type="button" class="ui-btn" @click="editMode = false" :disabled="saving">Cancel</button>
        <button type="submit" class="ui-btn primary" :disabled="saving">
          {{ saving ? 'Saving...' : 'Save' }}
        </button>
      </div>
    </form>
  </ModalShell>
</template>

<style scoped>
.meta {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 12px;
  align-items: center;
}

.badge {
  font-size: 12px;
  font-weight: 700;
  border: 1px solid rgba(43, 33, 25, 0.14);
  background: rgba(255, 255, 255, 0.55);
  border-radius: 999px;
  padding: 6px 10px;
}

.date {
  font-size: 12px;
  color: rgba(43, 33, 25, 0.62);
}

.read .content {
  white-space: pre-wrap;
  line-height: 1.55;
  font-size: 14px;
  color: rgba(43, 33, 25, 0.9);
  background: rgba(255, 255, 255, 0.4);
  border: 1px solid rgba(43, 33, 25, 0.12);
  border-radius: 14px;
  padding: 14px;
}

.edit {
  display: grid;
  gap: 12px;
}

.field {
  display: grid;
  gap: 8px;
}

.swatches {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.swatch {
  width: 26px;
  height: 26px;
  border-radius: 8px;
  border: 2px solid rgba(43, 33, 25, 0.18);
  cursor: pointer;
  box-shadow: 0 6px 12px rgba(0, 0, 0, 0.12);
}

.swatch.selected {
  border-color: rgba(46, 74, 63, 0.65);
  box-shadow:
    0 6px 12px rgba(0, 0, 0, 0.12),
    0 0 0 4px rgba(46, 74, 63, 0.18);
}

.actions {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 12px;
}

.primary {
  border-color: rgba(46, 74, 63, 0.35);
  background: rgba(46, 74, 63, 0.12);
}

.danger {
  border-color: rgba(122, 28, 28, 0.3);
  background: rgba(122, 28, 28, 0.08);
}
</style>
