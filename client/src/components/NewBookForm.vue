<script setup>
import { computed, reactive, ref } from 'vue'
import { useBookStore } from '../stores/bookStore'
import ModalShell from './ModalShell.vue'

const props = defineProps({
  roomIndex: { type: Number, required: true },
  shelfIndex: { type: Number, required: true },
  slotIndex: { type: Number, required: true }
})

const emit = defineEmits(['close'])

const store = useBookStore()

const saving = ref(false)

const form = reactive({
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

const titleCount = computed(() => form.title.length)
const contentCount = computed(() => form.content.length)

function validate() {
  errors.title = ''
  errors.category = ''
  errors.content = ''

  const title = form.title.trim()
  if (!title) errors.title = 'Title is required'
  else if (title.length > 50) errors.title = 'Title must be 50 characters or fewer'

  if (!form.category) errors.category = 'Please select a category'

  if (!form.content.trim()) errors.content = 'Content is required'
  else if (form.content.length > 5000) errors.content = 'Content must be 5000 characters or fewer'

  return !errors.title && !errors.category && !errors.content
}

async function submit() {
  if (!validate()) return

  saving.value = true
  try {
    await store.addBook({
      title: form.title.trim(),
      category: form.category,
      content: form.content,
      spineColor: form.spineColor,
      roomIndex: props.roomIndex,
      shelfIndex: props.shelfIndex,
      slotIndex: props.slotIndex
    })

    emit('close')
  } finally {
    saving.value = false
  }
}
</script>

<template>
  <ModalShell title="Add a Book" @close="emit('close')">
    <form class="form" @submit.prevent="submit">
      <div class="field">
        <div class="row">
          <label class="ui-label" for="title">Title</label>
          <div class="ui-help">{{ titleCount }}/50</div>
        </div>
        <input id="title" v-model="form.title" class="ui-field" maxlength="50" autocomplete="off" />
        <div v-if="errors.title" class="ui-error">{{ errors.title }}</div>
      </div>

      <div class="field">
        <label class="ui-label" for="category">Category</label>
        <select id="category" v-model="form.category" class="ui-field">
          <option value="" disabled>Select one...</option>
          <option v-for="c in store.categoryOptions" :key="c.id" :value="c.id">
            {{ c.emoji }} {{ c.label }}
          </option>
        </select>
        <div v-if="errors.category" class="ui-error">{{ errors.category }}</div>
      </div>

      <div class="field">
        <div class="row">
          <label class="ui-label" for="content">Content</label>
          <div class="ui-help">{{ contentCount.toLocaleString() }}/5,000</div>
        </div>
        <textarea
          id="content"
          v-model="form.content"
          class="ui-field"
          rows="7"
          maxlength="5000"
          placeholder="Write something sweet..."
        ></textarea>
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
            :class="{ selected: form.spineColor === c }"
            :style="{ background: c }"
            @click="form.spineColor = c"
            :aria-label="`Pick color ${c}`"
          ></button>
        </div>
        <div class="ui-help">Leave unselected to choose a random color.</div>
      </div>

      <div class="actions">
        <button type="button" class="ui-btn" @click="emit('close')">Cancel</button>
        <button type="submit" class="ui-btn primary" :disabled="saving">
          {{ saving ? 'Adding...' : 'Add to Shelf' }}
        </button>
      </div>
    </form>
  </ModalShell>
</template>

<style scoped>
.form {
  display: grid;
  gap: 14px;
}

.field {
  display: grid;
  gap: 8px;
}

.row {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 10px;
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
  margin-top: 8px;
}

.primary {
  border-color: rgba(46, 74, 63, 0.35);
  background: rgba(46, 74, 63, 0.12);
}
</style>
