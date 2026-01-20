# PRD: The Family Bookshelf

## Overview

A shared digital bookshelf where two users (husband and wife) can add "books" that contain short love notes, memories, or messages to each other. Each book appears as a spine on a cozy bookshelf UI. Users can click empty slots to add new books or click existing books to read them.

**Purpose:** Birthday gift that becomes a living, growing keepsake.

**Target completion:** One day (MVP)

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | Vue 3 + Vite |
| State Management | Pinia |
| Backend | Express.js (Node) |
| Database | JSON file (books.json) |
| Styling | Pure CSS (no frameworks) |
| Notifications | Custom toast component |

---

## Project Structure

```
/family-bookshelf
├── /server
│   ├── index.js          # Express server
│   ├── books.json        # Data storage (gitignored)
│   ├── package.json
│   └── .env              # Server config
├── /client
│   ├── index.html
│   ├── vite.config.js
│   ├── package.json
│   ├── .env              # Client config
│   └── /src
│       ├── main.js
│       ├── App.vue
│       ├── /components
│       │   ├── UserSelect.vue
│       │   ├── RoomView.vue
│       │   ├── Bookshelf.vue
│       │   ├── ShelfRow.vue
│       │   ├── BookSpine.vue
│       │   ├── EmptySlot.vue
│       │   ├── BookModal.vue
│       │   ├── NewBookForm.vue
│       │   ├── Toast.vue
│       │   └── NavigationArrows.vue
│       ├── /stores
│       │   └── bookStore.js
│       └── /assets
│           └── styles.css
├── .gitignore
└── README.md
```

---

## Data Models

### Book

```json
{
  "id": "uuid-string",
  "title": "On the Queen of My Hive",
  "author": "husband",
  "category": "apiology",
  "content": "The full text of the note/memory goes here...",
  "spineColor": "#8B4513",
  "createdAt": "2025-01-20T09:00:00Z",
  "roomIndex": 0,
  "shelfIndex": 0,
  "slotIndex": 2
}
```

### books.json (full structure)

```json
{
  "config": {
    "shelfCount": 3,
    "slotsPerShelf": 6,
    "familyName": "Our Family",
    "users": [
      { "id": "husband", "displayName": "Husband", "emoji": "🐝" },
      { "id": "wife", "displayName": "Wife", "emoji": "📚" }
    ]
  },
  "books": []
}
```

### Categories (for dropdown)

```javascript
const categories = [
  { id: 'memories', label: 'Memories', emoji: '💭' },
  { id: 'love-notes', label: 'Love Notes', emoji: '💕' },
  { id: 'apiology', label: 'Apiology', emoji: '🐝' },
  { id: 'poultry-sciences', label: 'Poultry Sciences', emoji: '🐔' },
  { id: 'preserves', label: 'Preserves & Canning', emoji: '🍯' },
  { id: 'theology', label: 'Theology', emoji: '✝️' },
  { id: 'literary-studies', label: 'Literary Studies', emoji: '📖' },
  { id: 'family', label: 'Family Archives', emoji: '👨‍👩‍👧‍👦' },
  { id: 'misc', label: 'Miscellaneous', emoji: '📦' }
]
```

### Spine Colors (for picker or random assignment)

```javascript
const spineColors = [
  '#8B4513', // saddle brown
  '#2E4A3F', // forest green
  '#4A3728', // dark brown
  '#8B0000', // dark red
  '#2F4F4F', // dark slate
  '#483D8B', // dark slate blue
  '#6B4423', // leather brown
  '#3C1414', // deep burgundy
  '#1C3A1C', // hunter green
  '#2C2C54'  // midnight purple
]
```

---

## API Endpoints

**Base URL:** `http://localhost:3000` (configurable via environment variable)

| Method | Endpoint | Description | Request Body |
|--------|----------|-------------|--------------|
| GET | /api/books | Get all data (config + books) | — |
| POST | /api/books | Create new book | `{ title, author, category, content, spineColor? }` |
| PUT | /api/books/:id | Update a book | `{ title?, category?, content?, spineColor? }` |
| DELETE | /api/books/:id | Delete a book | — |

### Response format

All endpoints return JSON. Errors return `{ "error": "message" }` with appropriate status code.

---

## Component Specifications

### App.vue

- Root component
- Shows `UserSelect` if no user chosen (stored in `localStorage`)
- Once user selected, shows header with:
  - Family name (centered)
  - Current user display (name + emoji) on right
  - "Switch User" button on left
- Shows `RoomView` component
- Contains global `Toast` component for notifications

### UserSelect.vue

- Simple screen: "Who's reading today?"
- Two clickable cards showing each user's displayName and emoji
- On click, stores selection in `localStorage` as `currentUser` and emits event to App.vue
- Clean, centered layout with warm styling

### RoomView.vue

- Manages room navigation state (currentRoomIndex)
- Fetches books from API on mount
- Calculates total number of rooms needed based on books.length
- Renders `NavigationArrows` component if multiple rooms exist
- Renders `Bookshelf` component for current room
- Handles left/right navigation (arrow keys + on-screen arrows)

### NavigationArrows.vue

- Props: `hasLeftRoom` (boolean), `hasRightRoom` (boolean)
- Shows large, tasteful left/right arrows on screen edges
- Only visible when hovering near edge or on mobile (always visible)
- Emits `navigate-left` and `navigate-right` events
- Smooth fade-in/out transition

### Bookshelf.vue

- Props: `roomIndex` (number), `books` (array of books for this room)
- Renders X `ShelfRow` components based on `config.shelfCount`
- Passes appropriate books to each shelf row
- Shows decorative elements on shelf ends (plant, bee, chicken) - stretch goal

### ShelfRow.vue

- Props: `roomIndex`, `shelfIndex`, `slots` (number), `books` (array for this row)
- Renders a horizontal shelf with realistic wood texture
- **Shelf plank design:**
  - Height: 12-15px
  - Background: Rich wood gradient
    ```css
    background: linear-gradient(to bottom,
      #654321 0%,
      #8B4513 20%,
      #A0522D 50%,
      #8B4513 80%,
      #654321 100%
    );
    ```
  - **Wood grain effect:** Use repeating-linear-gradient or SVG pattern for subtle grain
  - **Top edge:** 1px lighter highlight (`rgba(255,255,255,0.2)`)
  - **Shadow beneath shelf:**
    ```css
    box-shadow: 
      0 3px 8px rgba(0,0,0,0.3),
      inset 0 1px 0 rgba(255,255,255,0.2);
    ```
  - **Optional:** Very subtle `border-radius` on corners (1-2px)
- **Book container above shelf:**
  - Display: flex
  - Align items to bottom (books rest on shelf)
  - Slight padding between books (2-3px) for realism
- Maps through slots, rendering either `BookSpine` or `EmptySlot`
- Fixed height container to prevent layout shifts
- **Decorative elements (stretch goal):** Small icons at shelf ends (🪴, 🐝, 📚)

### BookSpine.vue

- Props: `book` object
- Fixed width: 80px
- Height: varies by shelf position (180-220px for visual variety)
- Displays as a 3D book spine with:
  - **Base color:** from `book.spineColor`
  - **3D depth effect:** Multiple box-shadows to create dimension:
    ```css
    box-shadow: 
      2px 0 5px rgba(0,0,0,0.2),           /* right edge shadow */
      inset -2px 0 3px rgba(0,0,0,0.1),    /* inner right edge */
      inset 2px 0 3px rgba(255,255,255,0.2); /* left highlight */
    ```
  - **Gradient overlay:** Subtle linear gradient for lighting effect (lighter at top-left, darker bottom-right)
  - **Border details:** 
    - Left edge: 3px solid border slightly darker than base color (book binding)
    - Right edge: thin gold/tan line for page edge effect
  - **Title text:** 
    - Rotated -90deg or `writing-mode: vertical-rl`
    - Font: serif (Georgia or Playfair Display)
    - Color: cream/off-white with text-shadow for readability
    - Letter-spacing: 0.05em
    - Padding from edges
    - Text overflow: ellipsis if too long
  - **Author emoji:** 
    - Small (14-16px) at bottom of spine
    - Slight padding from edge
  - **Texture (optional):** Very subtle noise/grain overlay for paper/leather feel
- **Hover effect:** 
  - `transform: translateY(-8px)` with `transition: transform 0.2s ease`
  - Brighten slightly with filter or overlay
  - Enhance box-shadow for "pulled out" effect
- Click: opens `BookModal` in read mode
- **Visual variations:** Slight random rotation (-1 to 1 degree) for organic feel

### EmptySlot.vue

- Fixed width: 80px to match BookSpine
- Height: 200px (average book height)
- **Default state:**
  - Very subtle dashed border: `2px dashed rgba(139, 69, 19, 0.2)`
  - Background: transparent or very faint `rgba(245, 245, 220, 0.05)`
  - Centered "+" icon in muted color (opacity: 0.3)
- **Hover state:**
  - Smooth transition (250ms ease)
  - Background: `rgba(245, 245, 220, 0.3)`
  - Border: `2px dashed rgba(139, 69, 19, 0.4)` (more visible)
  - "+" icon brightens (opacity: 0.7, slight scale increase)
  - Soft inner glow: `box-shadow: inset 0 0 20px rgba(255, 255, 255, 0.3)`
  - Cursor: pointer
- Click: opens `NewBookForm` modal
- Passes `roomIndex`, `shelfIndex`, and `slotIndex` to form
- **Styling notes:**
  - Should feel inviting, not intrusive
  - Maintain warm, cozy aesthetic
  - "+" should be serif or match book title font style

### BookModal.vue

- Props: `book` object, `currentUser`
- Displays full book content in a nice readable format
- Shows: title, author name + emoji, category badge, content, date added
- Content rendered with `white-space: pre-wrap` to preserve line breaks
- If `book.author === currentUser`, show Edit and Delete buttons
- Both users can read all books regardless of author
- Close button (X) in top-right
- Click outside modal or ESC key to close
- Edit mode: inline form with same fields as NewBookForm
- Delete: shows confirmation prompt before deleting

### NewBookForm.vue

- Modal form for creating a new book
- Props: `roomIndex`, `shelfIndex`, `slotIndex` (to assign position)
- Fields:
  - **Title** (text input, required, max 50 characters)
    - Character counter below input
    - Inline validation error if empty on submit
  - **Category** (dropdown, required)
  - **Content** (textarea, required, max 5000 characters)
    - Character counter below textarea
    - Auto-expanding height or fixed with scroll
  - **Spine Color** (color picker showing preset swatches)
    - Defaults to random color from `spineColors` if not selected
- Author is auto-set from `currentUser`
- Submit button: "Add to Shelf" (disabled while saving)
- Cancel button (closes modal)
- Loading state on submit button
- Displays validation errors inline
- On success: closes modal, shows toast notification, book appears on shelf

### Toast.vue

- Global notification component
- Props: `message` (string), `type` ('success' | 'error' | 'info')
- Auto-dismiss after 3 seconds
- Slide in from top-right corner
- Queue multiple toasts if rapid-fire actions
- Success examples:
  - "Book added to shelf! 📚"
  - "Book updated successfully"
  - "Book deleted"
- Error examples:
  - "Failed to save book. Please try again."
  - "Failed to load books. [Retry button]"

### bookStore.js (Pinia)

**State:**
- `config` (object)
- `books` (array)
- `currentUser` (string: 'husband' | 'wife')
- `loading` (boolean)
- `error` (string | null)
- `toasts` (array)

**Actions:**
- `fetchBooks()` — GET /api/books
  - Sets loading state
  - Handles errors with retry option
  - Updates config and books
- `addBook(bookData)` — POST /api/books
  - Calculates next available slot position
  - If all slots full, creates new room
  - Returns new book or error
- `updateBook(id, bookData)` — PUT /api/books/:id
- `deleteBook(id)` — DELETE /api/books/:id
  - Shows confirmation before deleting
- `setCurrentUser(userId)` — saves to `localStorage` as `currentUser`
- `showToast(message, type)` — adds toast to queue
- `dismissToast(index)` — removes toast from queue

**Getters:**
- `getBooksByRoom(roomIndex)` — returns all books for a room
- `getBooksByShelf(roomIndex, shelfIndex)` — returns books for specific shelf
- `currentUserData` — returns full user object
- `totalRooms` — calculates number of rooms needed
- `nextAvailableSlot` — returns `{ roomIndex, shelfIndex, slotIndex }`

**Book Placement Algorithm:**
```javascript
// When adding a book:
// 1. Find first empty slot counting left-to-right, top-to-bottom
// 2. Start from room 0, shelf 0, slot 0
// 3. If all existing slots are full, add to room N+1, shelf 0, slot 0
// 4. Books are displayed in the order they appear in the JSON array
```

---

## UI/UX Requirements

### General Aesthetic

- Cozy, warm, library vibes
- Color palette: warm browns, cream/off-white, forest green accents
- Font: serif for titles (Georgia, Garamond, or Google Font like "Playfair Display"), clean sans-serif for UI elements
- Soft shadows and warm lighting effects

### Visual Design Details

**Background/Room:**
- Warm, textured background suggesting old library or study
- Color: `#F5F5DC` (beige) to `#E8DCC4` (warm cream)
- Optional: Very subtle paper/canvas texture overlay
- Soft vignette effect (darker at edges, lighter in center)
- Consider: Gradient from slightly darker at top to lighter at bottom (overhead lighting effect)

**Book Spine Rendering:**
Books should look like real book spines with dimension and texture:

1. **3D Depth:**
   - Use multiple box-shadows for realistic depth
   - Inset shadows on one side, outset on the other
   - Should appear to "stick out" from wall

2. **Color Treatment:**
   - Base color from `spineColors` array
   - Apply subtle `linear-gradient` overlay for lighting (10-15% darker on one edge)
   - Consider: `filter: brightness(0.95)` on non-hovered state

3. **Typography:**
   - Title should be clearly readable
   - Use contrasting color (cream on dark spines, dark brown on light spines)
   - Text shadow for legibility: `text-shadow: 1px 1px 2px rgba(0,0,0,0.3)`
   - Consider: Small decorative elements (dots, lines) above/below title

4. **Book Variations:**
   - Slight height variations (175-215px) for organic look
   - Very subtle random rotation (-1 to 1 degree) using CSS `transform`
   - Mix of slightly different widths (75-85px) - optional enhancement

**Empty Slot Design:**
- Don't just show dashed outline
- Subtle rectangular area with very faint border
- On hover: 
  - Soft glow effect (`box-shadow: inset 0 0 20px rgba(255,255,255,0.3)`)
  - "+" symbol fades in
  - Background: `rgba(245, 245, 220, 0.2)`
- Transitions should be smooth (200-300ms)

**Shelf Realism:**
- Wood grain is key - use CSS gradients or SVG pattern
- Multiple shades of brown for dimension
- Highlight on top edge (light catches it)
- Shadow underneath projects onto background
- Optional: Very subtle texture overlay image

**Overall Polish:**
- Soft shadows everywhere (never harsh black shadows)
- Use `rgba()` for all shadow colors
- Warm light simulation: slightly warmer (yellower) highlights
- Cool shadows: slightly cooler (bluer) shadows
- Consistent lighting direction: top-left to bottom-right

### Bookshelf Visual

```
┌─────────────────────────────────────────────────────────┐
│  ← (arrow if room to left)                (arrow →)    │
│                                                         │
│  ┌─────────────────────────────────────────────────┐   │
│  │ ▐▌▐▌▐▌▐▌▐▌░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░│ 🪴 │   │
│  │▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄│   │
│  │ ▐▌▐▌░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░│   │   │
│  │▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄│   │
│  │ ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░│ 🐝 │   │
│  │▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄│   │
│  └─────────────────────────────────────────────────┘   │
│                                                         │
│                   Room 1 of 3                           │
└─────────────────────────────────────────────────────────┘

▐▌ = book spine (filled slot, 80px width)
░░ = empty slot (clickable to add, 80px width)
▄▄ = shelf plank (wood texture via CSS gradient)
```

### Animations (Pure CSS)

1. **Book hover:** `transform: translateY(-8px)` with `transition: transform 0.2s ease`
2. **Modal open:** Fade in + scale from 0.95 to 1, 200ms ease-out
3. **Modal close:** Reverse of open
4. **Empty slot hover:** Subtle background color change (#f5f5dc with 30% opacity)
5. **Room transition:** Slide animation when navigating between rooms (transform: translateX)
6. **Toast notifications:** Slide in from top-right, fade out on dismiss
7. **Shelf load-in (stretch goal):** Books slide in from left, staggered by 50ms each

### Responsive Behavior

**Desktop (>1024px):**
- Full room view: 3 shelves, 6 slots per shelf
- Navigation arrows on screen edges
- Modal: centered, max-width 600px

**Tablet (768px - 1024px):**
- Full room view: 3 shelves, 4-5 slots per shelf
- Adjust slot width proportionally
- Navigation arrows visible

**Mobile (<768px):**
- **One shelf at a time** with vertical swipe/scroll
- Each shelf is full-width
- Simplified navigation: tap top/bottom or swipe to next shelf
- Book spines: 60px width (narrower)
- Modal: full-screen with close button in header
- Room navigation: arrows at very top of screen
- Consider: room indicator dots at bottom

### Input Validation

**Title Field:**
- Required: "Title is required"
- Max length: 50 characters
- Character counter: "45/50"
- Trim whitespace

**Content Field:**
- Required: "Content is required"
- Max length: 5000 characters
- Character counter: "1,234/5,000"
- Preserve line breaks on save and display

**Category:**
- Required: "Please select a category"

**Spine Color:**
- Optional: if not selected, randomly assign from `spineColors` array

### Security & Sanitization

- Escape HTML in title and content when rendering to prevent XSS
- Use Vue's default text interpolation ({{ }}) which auto-escapes
- For content with line breaks, use `v-html` with sanitized HTML or `white-space: pre-wrap`
- Server-side: basic validation of required fields and data types

---

## CSS Reference Examples

To help the AI agent implement the visual design, here are key CSS patterns to use:

### Book Spine Example

```css
.book-spine {
  width: 80px;
  height: 200px;
  background: var(--spine-color); /* from book.spineColor */
  position: relative;
  
  /* 3D depth effect */
  box-shadow: 
    2px 0 5px rgba(0, 0, 0, 0.2),
    inset -2px 0 3px rgba(0, 0, 0, 0.1),
    inset 2px 0 3px rgba(255, 255, 255, 0.2);
  
  /* Lighting gradient */
  background-image: linear-gradient(
    135deg,
    rgba(255, 255, 255, 0.1) 0%,
    transparent 50%,
    rgba(0, 0, 0, 0.1) 100%
  );
  
  /* Book binding edge */
  border-left: 3px solid rgba(0, 0, 0, 0.3);
  border-right: 1px solid rgba(210, 180, 140, 0.6);
  
  /* Slight random variation */
  transform: rotate(calc(var(--random-rotation) * 1deg));
  
  transition: transform 0.2s ease, box-shadow 0.2s ease;
  cursor: pointer;
}

.book-spine:hover {
  transform: translateY(-8px) rotate(calc(var(--random-rotation) * 1deg));
  box-shadow: 
    2px 2px 10px rgba(0, 0, 0, 0.3),
    inset -2px 0 3px rgba(0, 0, 0, 0.1),
    inset 2px 0 3px rgba(255, 255, 255, 0.3);
}

.book-title {
  writing-mode: vertical-rl;
  text-orientation: mixed;
  font-family: 'Playfair Display', Georgia, serif;
  color: #F5F5DC;
  font-size: 14px;
  letter-spacing: 0.05em;
  text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.4);
  padding: 12px 8px;
  text-overflow: ellipsis;
  overflow: hidden;
  white-space: nowrap;
}
```

### Wooden Shelf Example

```css
.shelf-plank {
  height: 14px;
  width: 100%;
  background: linear-gradient(to bottom,
    #654321 0%,
    #8B4513 20%,
    #A0522D 50%,
    #8B4513 80%,
    #654321 100%
  );
  
  /* Wood grain texture */
  background-image: 
    linear-gradient(to bottom,
      #654321 0%,
      #8B4513 20%,
      #A0522D 50%,
      #8B4513 80%,
      #654321 100%
    ),
    repeating-linear-gradient(
      90deg,
      rgba(0, 0, 0, 0.05) 0px,
      transparent 2px,
      transparent 4px,
      rgba(0, 0, 0, 0.05) 6px
    );
  
  box-shadow: 
    0 3px 8px rgba(0, 0, 0, 0.3),
    inset 0 1px 0 rgba(255, 255, 255, 0.2);
  
  border-radius: 2px;
  position: relative;
}

.shelf-plank::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 1px;
  background: rgba(255, 255, 255, 0.3);
}
```

### Room Background Example

```css
.room-background {
  min-height: 100vh;
  background: linear-gradient(to bottom, #E8DCC4 0%, #F5F5DC 100%);
  
  /* Subtle texture */
  background-image: 
    linear-gradient(to bottom, #E8DCC4 0%, #F5F5DC 100%),
    url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100"><filter id="noise"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="4" /></filter><rect width="100" height="100" filter="url(%23noise)" opacity="0.05" /></svg>');
  
  /* Vignette effect */
  box-shadow: inset 0 0 200px rgba(0, 0, 0, 0.1);
}
```

### Empty Slot Example

```css
.empty-slot {
  width: 80px;
  height: 200px;
  border: 2px dashed rgba(139, 69, 19, 0.2);
  background: rgba(245, 245, 220, 0.05);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.25s ease;
}

.empty-slot:hover {
  background: rgba(245, 245, 220, 0.3);
  border-color: rgba(139, 69, 19, 0.4);
  box-shadow: inset 0 0 20px rgba(255, 255, 255, 0.3);
}

.empty-slot-icon {
  font-size: 32px;
  color: rgba(139, 69, 19, 0.3);
  font-family: Georgia, serif;
  transition: all 0.25s ease;
}

.empty-slot:hover .empty-slot-icon {
  opacity: 0.7;
  transform: scale(1.1);
}
```

These examples should guide implementation while maintaining flexibility for the AI agent to adapt as needed.

---

## Express Server Requirements

### File: /server/index.js

```javascript
import express from 'express'
import cors from 'cors'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const app = express()
const PORT = process.env.PORT || 3000
const DATA_FILE = path.join(__dirname, 'books.json')

app.use(cors())
app.use(express.json())

// Initialize books.json if it doesn't exist
if (!fs.existsSync(DATA_FILE)) {
  const defaultData = {
    config: {
      shelfCount: 3,
      slotsPerShelf: 6,
      familyName: "Our Family",
      users: [
        { id: "husband", displayName: "Husband", emoji: "🐝" },
        { id: "wife", displayName: "Wife", emoji: "📚" }
      ]
    },
    books: []
  }
  fs.writeFileSync(DATA_FILE, JSON.stringify(defaultData, null, 2))
  console.log('Created books.json with default configuration')
}

// Helper to read/write JSON
const readData = () => JSON.parse(fs.readFileSync(DATA_FILE, 'utf-8'))
const writeData = (data) => fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2))

// GET all data
app.get('/api/books', (req, res) => {
  try {
    const data = readData()
    res.json(data)
  } catch (err) {
    console.error('Error reading data:', err)
    res.status(500).json({ error: 'Failed to read data' })
  }
})

// POST new book
app.post('/api/books', (req, res) => {
  try {
    const { title, author, category, content, spineColor, roomIndex, shelfIndex, slotIndex } = req.body
    
    // Basic validation
    if (!title || !author || !category || !content) {
      return res.status(400).json({ error: 'Missing required fields' })
    }
    
    if (title.length > 50) {
      return res.status(400).json({ error: 'Title too long (max 50 characters)' })
    }
    
    if (content.length > 5000) {
      return res.status(400).json({ error: 'Content too long (max 5000 characters)' })
    }
    
    const data = readData()
    const newBook = {
      id: crypto.randomUUID(),
      title: title.trim(),
      author,
      category,
      content,
      spineColor: spineColor || '#8B4513',
      roomIndex: roomIndex ?? 0,
      shelfIndex: shelfIndex ?? 0,
      slotIndex: slotIndex ?? 0,
      createdAt: new Date().toISOString()
    }
    data.books.push(newBook)
    writeData(data)
    res.status(201).json(newBook)
  } catch (err) {
    console.error('Error creating book:', err)
    res.status(500).json({ error: 'Failed to create book' })
  }
})

// PUT update book
app.put('/api/books/:id', (req, res) => {
  try {
    const data = readData()
    const index = data.books.findIndex(b => b.id === req.params.id)
    if (index === -1) {
      return res.status(404).json({ error: 'Book not found' })
    }
    
    const { title, category, content, spineColor } = req.body
    
    // Validation
    if (title && title.length > 50) {
      return res.status(400).json({ error: 'Title too long (max 50 characters)' })
    }
    
    if (content && content.length > 5000) {
      return res.status(400).json({ error: 'Content too long (max 5000 characters)' })
    }
    
    // Update only provided fields
    if (title) data.books[index].title = title.trim()
    if (category) data.books[index].category = category
    if (content) data.books[index].content = content
    if (spineColor) data.books[index].spineColor = spineColor
    
    writeData(data)
    res.json(data.books[index])
  } catch (err) {
    console.error('Error updating book:', err)
    res.status(500).json({ error: 'Failed to update book' })
  }
})

// DELETE book
app.delete('/api/books/:id', (req, res) => {
  try {
    const data = readData()
    const initialLength = data.books.length
    data.books = data.books.filter(b => b.id !== req.params.id)
    if (data.books.length === initialLength) {
      return res.status(404).json({ error: 'Book not found' })
    }
    writeData(data)
    res.json({ success: true })
  } catch (err) {
    console.error('Error deleting book:', err)
    res.status(500).json({ error: 'Failed to delete book' })
  }
})

app.listen(PORT, '0.0.0.0', () => {
  console.log(`✨ Family Bookshelf Server running at http://localhost:${PORT}`)
  console.log(`📱 Network access: http://<your-local-ip>:${PORT}`)
})
```

### Initial /server/books.json

```json
{
  "config": {
    "shelfCount": 3,
    "slotsPerShelf": 6,
    "familyName": "Our Family",
    "users": [
      { "id": "husband", "displayName": "Husband", "emoji": "🐝" },
      { "id": "wife", "displayName": "Wife", "emoji": "📚" }
    ]
  },
  "books": []
}
```

### Server package.json

```json
{
  "name": "family-bookshelf-server",
  "version": "1.0.0",
  "type": "module",
  "description": "Backend for Family Bookshelf",
  "main": "index.js",
  "scripts": {
    "start": "node index.js",
    "dev": "node --watch index.js"
  },
  "dependencies": {
    "express": "^4.18.2",
    "cors": "^2.8.5"
  }
}
```

---

## Environment Configuration

### /server/.env

```
PORT=3000
NODE_ENV=development
```

### /client/.env

```
VITE_API_URL=http://localhost:3000
```

### Usage in Code

**Client (bookStore.js):**
```javascript
const API_URL = import.meta.env.VITE_API_URL

// All API calls use:
fetch(`${API_URL}/api/books`)
```

**Server (index.js):**
```javascript
const PORT = process.env.PORT || 3000
```

---

## MVP Scope (Day 1)

**Must have:**

- ✅ User selection screen with localStorage persistence
- ✅ "Switch User" button in header
- ✅ Room-based navigation system
  - Automatically create new rooms when slots fill up
  - Left/right arrows to navigate between rooms
  - Room indicator ("Room 1 of 3")
- ✅ Bookshelf display with 3 shelves per room, 6 slots per shelf
- ✅ Click empty slot → add new book form with validation
- ✅ Click existing book → view modal
- ✅ Create, read, update, delete books (full CRUD)
- ✅ Books persist to JSON file
- ✅ Toast notifications for all actions
- ✅ Basic cozy styling with warm color palette
- ✅ Hover animations on books and empty slots
- ✅ Responsive design (desktop, tablet, mobile)
- ✅ Pre-seed with 2-3 books as the "gift"
- ✅ Character limits and validation
- ✅ Content preserves line breaks
- ✅ Random spine color assignment if not selected
- ✅ Input sanitization
- ✅ README.md with setup instructions

---

## Stretch Goals (If Time)

- 🎨 Decorative elements (small plant, bee, chicken) on shelf ends
- 🎵 Sound effect on book open (page flip)
- 🌙 Light/dark mode (daytime library vs. candlelit evening)
- 📄 Export all books as PDF keepsake
- 🐝 Animated bee that occasionally flies across screen (CSS keyframes)
- 🎨 Drag and drop to rearrange books
- 📌 "Librarian's Note" — a pinned welcome message
- 🏠 Custom room backgrounds or themes
- 📊 Stats page: total books, books by category, reading streaks

---

## Dev Setup Commands

### Server

```bash
cd server
npm init -y
npm install express cors
# Add "type": "module" to package.json
# Create .env file with PORT=3000
node index.js
# Or: npm run dev (with --watch flag)
```

### Client

```bash
cd client
npm create vite@latest . -- --template vue
npm install pinia
# Create .env file with VITE_API_URL=http://localhost:3000
npm run dev
```

### Concurrent Development (Optional)

**Option 1: Two Terminals**
```bash
# Terminal 1
cd server && npm run dev

# Terminal 2
cd client && npm run dev
```

**Option 2: npm-run-all**
```bash
# In root directory
npm install -D npm-run-all
# Add script: "dev": "npm-run-all --parallel dev:*"
# Add "dev:server": "cd server && npm run dev"
# Add "dev:client": "cd client && npm run dev"
npm run dev
```

---

## .gitignore

```
# Dependencies
node_modules/

# Environment files
.env
.env.local
.env.production

# Build output
dist/
build/

# Personal data
server/books.json

# OS files
.DS_Store
Thumbs.db

# IDE
.vscode/
.idea/
*.swp
*.swo

# Logs
*.log
npm-debug.log*
```

---

## README.md Structure

The AI agent should create a README.md with the following sections:

```markdown
# 📚 The Family Bookshelf

A cozy digital bookshelf for sharing love notes, memories, and messages between family members.

## Features

- 📖 Add books with titles, categories, and personal messages
- 🏠 Multiple "rooms" that expand as your collection grows
- 💕 Personalized categories (Love Notes, Memories, Apiology, etc.)
- 🎨 Colorful book spines with warm, library aesthetic
- 📱 Works on desktop, tablet, and mobile

## Quick Start

### Prerequisites
- Node.js 18+ installed

### Installation

1. Clone or download this project
2. Install server dependencies:
   ```bash
   cd server
   npm install
   ```
3. Install client dependencies:
   ```bash
   cd client
   npm install
   ```

### Running the App

1. Start the server:
   ```bash
   cd server
   npm start
   ```

2. In a new terminal, start the client:
   ```bash
   cd client
   npm run dev
   ```

3. Open http://localhost:5173 in your browser

### Access from Phone/Tablet

1. Find your computer's local IP address:
   - Mac/Linux: `ifconfig | grep inet`
   - Windows: `ipconfig`
2. Make sure your phone is on the same WiFi network
3. Open `http://<your-ip>:5173` on your phone

## Customization

Edit `server/books.json` to customize:
- Family name
- User names and emojis
- Number of shelves per room
- Slots per shelf

## Tech Stack

- Frontend: Vue 3 + Vite
- Backend: Express.js
- Database: JSON file storage
- Styling: Pure CSS

## License

Personal project - feel free to adapt for your own family!
```

---

## Notes for AI Agent

1. **Start with the Express server** and verify it works with curl/Postman
2. **Scaffold Vue app** with Pinia store and environment variables
3. **Get data fetching working first** (display raw JSON to confirm API connection)
4. **Build component hierarchy:** App → RoomView → Bookshelf → ShelfRow → BookSpine
5. **Add room navigation:** arrows, state management, transitions
6. **Build modals:** BookModal and NewBookForm with validation
7. **Add Toast notifications** for all user actions
8. **Style as you go,** but don't get stuck on perfection — functional first
9. **Test responsive design** at desktop, tablet, and mobile widths
10. **Test on local network** (phone) before calling it done
11. **Create README.md** with clear setup instructions
12. **Pre-seed the database** with the gift books (see below)

**The goal is a working, heartfelt gift — not production-ready code. Charm > polish.**

---

## Sample Seed Books

Pre-populate `server/books.json` with these to make it a gift out of the box:

```json
{
  "config": {
    "shelfCount": 3,
    "slotsPerShelf": 6,
    "familyName": "Our Family",
    "users": [
      { "id": "husband", "displayName": "Husband", "emoji": "🐝" },
      { "id": "wife", "displayName": "Wife", "emoji": "📚" }
    ]
  },
  "books": [
    {
      "id": "seed-1",
      "title": "On the Queen of My Hive",
      "author": "husband",
      "category": "apiology",
      "content": "You're the queen bee of this family. The way you hold everything together while somehow still being the sweetest person I know... I don't know how you do it. Happy birthday, my love.",
      "spineColor": "#8B4513",
      "roomIndex": 0,
      "shelfIndex": 0,
      "slotIndex": 0,
      "createdAt": "2025-01-20T08:00:00Z"
    },
    {
      "id": "seed-2",
      "title": "Why the Chickens Love You Most",
      "author": "husband",
      "category": "poultry-sciences",
      "content": "It's because you're the one who actually remembers to give them treats. But also because you talk to them like they're people. And honestly? I think they understand you.",
      "spineColor": "#2E4A3F",
      "roomIndex": 0,
      "shelfIndex": 0,
      "slotIndex": 1,
      "createdAt": "2025-01-20T08:01:00Z"
    },
    {
      "id": "seed-3",
      "title": "Proverbs 31 (Annotated)",
      "author": "husband",
      "category": "theology",
      "content": "\"She is worth far more than rubies.\" Understatement.\n\n\"She speaks with wisdom.\" Especially about books.\n\n\"Her children rise up and call her blessed.\" They will.\n\n\"Her husband also, and he praises her.\" That's me. Right now. Always.",
      "spineColor": "#4A3728",
      "roomIndex": 0,
      "shelfIndex": 0,
      "slotIndex": 2,
      "createdAt": "2025-01-20T08:02:00Z"
    }
  ]
}
```

---

**End of PRD**
