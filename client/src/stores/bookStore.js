import { defineStore } from 'pinia'
import { categories, spineColors } from './constants'

const envApiUrl = import.meta.env.VITE_API_URL || ''

// Helpful for LAN testing: if the app is opened via http://<your-ip>:5173
// and VITE_API_URL is set to http://localhost:3001, rewrite "localhost"
// to the current hostname so phones/tablets can still reach the server.
const API_URL = envApiUrl
  ? envApiUrl
      .replace('127.0.0.1', window.location.hostname)
      .replace('localhost', window.location.hostname)
      .replace(/\/$/, '')
  : ''

const safeJson = async (res) => {
  const text = await res.text()
  try {
    return JSON.parse(text)
  } catch {
    return { error: text || 'Invalid JSON response' }
  }
}

const uid = () => {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) return crypto.randomUUID()
  return `toast-${Date.now()}-${Math.random().toString(16).slice(2)}`
}

export const useBookStore = defineStore('bookStore', {
  state: () => ({
    config: null,
    books: [],
    currentUser: localStorage.getItem('currentUser') || null,
    loading: false,
    error: null,
    toasts: []
  }),

  getters: {
    currentUserData(state) {
      if (!state.config?.users || !state.currentUser) return null
      return state.config.users.find((u) => u.id === state.currentUser) || null
    },

    totalRooms(state) {
      const maxRoomFromBooks = state.books.reduce(
        (max, b) => Math.max(max, typeof b.roomIndex === 'number' ? b.roomIndex : 0),
        0
      )
      return Math.max(1, maxRoomFromBooks + 1)
    },

    getBooksByRoom: (state) => {
      return (roomIndex) => state.books.filter((b) => b.roomIndex === roomIndex)
    },

    getBooksByShelf: (state) => {
      return (roomIndex, shelfIndex) =>
        state.books.filter((b) => b.roomIndex === roomIndex && b.shelfIndex === shelfIndex)
    },

    nextAvailableSlot(state) {
      const shelfCount = state.config?.shelfCount ?? 3
      const slotsPerShelf = state.config?.slotsPerShelf ?? 6

      const occupied = new Set(
        state.books.map((b) => `${b.roomIndex}:${b.shelfIndex}:${b.slotIndex}`)
      )

      for (let roomIndex = 0; roomIndex < state.totalRooms; roomIndex++) {
        for (let shelfIndex = 0; shelfIndex < shelfCount; shelfIndex++) {
          for (let slotIndex = 0; slotIndex < slotsPerShelf; slotIndex++) {
            const key = `${roomIndex}:${shelfIndex}:${slotIndex}`
            if (!occupied.has(key)) return { roomIndex, shelfIndex, slotIndex }
          }
        }
      }

      // All existing rooms are full. Create a new room.
      return { roomIndex: state.totalRooms, shelfIndex: 0, slotIndex: 0 }
    },

    categoryOptions() {
      return categories
    },

    spineColorOptions() {
      return spineColors
    }
  },

  actions: {
    setCurrentUser(userId) {
      this.currentUser = userId
      localStorage.setItem('currentUser', userId)
    },

    switchUser() {
      this.currentUser = null
      localStorage.removeItem('currentUser')
    },

    showToast(message, type = 'info') {
      const id = uid()
      this.toasts.push({ id, message, type })

      window.setTimeout(() => {
        this.dismissToast(id)
      }, 3000)
    },

    dismissToast(id) {
      const idx = this.toasts.findIndex((t) => t.id === id)
      if (idx !== -1) this.toasts.splice(idx, 1)
    },

    async fetchBooks() {
      this.loading = true
      this.error = null

      try {
        const res = await fetch(`${API_URL}/api/books`)
        const data = await safeJson(res)

        if (!res.ok) throw new Error(data?.error || 'Failed to load books')

        this.config = data.config
        this.books = data.books
      } catch (err) {
        this.error = err?.message || String(err)
        this.showToast(`Failed to load books. ${this.error}`, 'error')
      } finally {
        this.loading = false
      }
    },

    randomSpineColor() {
      return spineColors[Math.floor(Math.random() * spineColors.length)]
    },

    async addBook({ title, category, content, spineColor, roomIndex, shelfIndex, slotIndex }) {
      if (!this.currentUser) {
        this.showToast('Please select a user first.', 'error')
        throw new Error('No current user')
      }

      const position =
        typeof roomIndex === 'number' && typeof shelfIndex === 'number' && typeof slotIndex === 'number'
          ? { roomIndex, shelfIndex, slotIndex }
          : this.nextAvailableSlot

      const payload = {
        title,
        author: this.currentUser,
        category,
        content,
        spineColor: spineColor || this.randomSpineColor(),
        ...position
      }

      const res = await fetch(`${API_URL}/api/books`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      })

      const data = await safeJson(res)
      if (!res.ok) {
        this.showToast(data?.error || 'Failed to save book. Please try again.', 'error')
        throw new Error(data?.error || 'Failed to create book')
      }

      this.books.push(data)
      this.showToast('Book added to shelf! 📚', 'success')
      return data
    },

    async updateBook(id, patch) {
      const res = await fetch(`${API_URL}/api/books/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(patch)
      })

      const data = await safeJson(res)
      if (!res.ok) {
        this.showToast(data?.error || 'Failed to update book. Please try again.', 'error')
        throw new Error(data?.error || 'Failed to update book')
      }

      const idx = this.books.findIndex((b) => b.id === id)
      if (idx !== -1) this.books[idx] = data

      this.showToast('Book updated successfully', 'success')
      return data
    },

    async deleteBook(id) {
      const res = await fetch(`${API_URL}/api/books/${id}`, { method: 'DELETE' })
      const data = await safeJson(res)

      if (!res.ok) {
        this.showToast(data?.error || 'Failed to delete book. Please try again.', 'error')
        throw new Error(data?.error || 'Failed to delete book')
      }

      this.books = this.books.filter((b) => b.id !== id)
      this.showToast('Book deleted', 'success')
      return true
    }
  }
})
