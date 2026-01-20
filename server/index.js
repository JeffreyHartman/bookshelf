import express from 'express'
import cors from 'cors'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { randomUUID } from 'node:crypto'
import dotenv from 'dotenv'

dotenv.config({ path: path.join(path.dirname(fileURLToPath(import.meta.url)), '.env') })

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const app = express()

const PORT = Number(process.env.PORT) || 3000
const DATA_FILE = path.join(__dirname, 'books.json')

app.use(cors())
app.use(express.json())

const defaultData = {
  config: {
    shelfCount: 3,
    slotsPerShelf: 6,
    familyName: 'The Hartman Family',
    users: [
      { id: 'husband', displayName: 'Jeffrey', emoji: '🤓' },
      { id: 'wife', displayName: 'Amaria', emoji: '📚' }
    ]
  },
  books: [
    {
      id: 'seed-1',
      title: 'On the Queen of My Hive',
      author: 'husband',
      category: 'apiology',
      content:
        "You're the queen bee of this family. The way you hold everything together while somehow still being the sweetest person I know... I don't know how you do it. Happy birthday, my love.",
      spineColor: '#8B4513',
      roomIndex: 0,
      shelfIndex: 0,
      slotIndex: 0,
      createdAt: '2025-01-20T08:00:00Z'
    },
    {
      id: 'seed-2',
      title: 'Why the Chickens Love You Most',
      author: 'husband',
      category: 'poultry-sciences',
      content:
        "It's because you're the one who actually remembers to give them treats. But also because you talk to them like they're people. And honestly? I think they understand you.",
      spineColor: '#2E4A3F',
      roomIndex: 0,
      shelfIndex: 0,
      slotIndex: 1,
      createdAt: '2025-01-20T08:01:00Z'
    },
    {
      id: 'seed-3',
      title: 'Proverbs 31 (Annotated)',
      author: 'husband',
      category: 'theology',
      content:
        '"She is worth far more than rubies." Understatement.\n\n"She speaks with wisdom." Especially about books.\n\n"Her children rise up and call her blessed." They will.\n\n"Her husband also, and he praises her." That\'s me. Right now. Always.',
      spineColor: '#4A3728',
      roomIndex: 0,
      shelfIndex: 0,
      slotIndex: 2,
      createdAt: '2025-01-20T08:02:00Z'
    }
  ]
}

// Initialize books.json if it doesn't exist (first run)
if (!fs.existsSync(DATA_FILE)) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(defaultData, null, 2))
  console.log('Created books.json with default configuration and seed books')
}

const readData = () => JSON.parse(fs.readFileSync(DATA_FILE, 'utf-8'))
const writeData = (data) =>
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2))

app.get('/api/books', (req, res) => {
  try {
    const data = readData()
    res.json(data)
  } catch (err) {
    console.error('Error reading data:', err)
    res.status(500).json({ error: 'Failed to read data' })
  }
})

app.post('/api/books', (req, res) => {
  try {
    const {
      title,
      author,
      category,
      content,
      spineColor,
      roomIndex,
      shelfIndex,
      slotIndex
    } = req.body

    if (!title || !author || !category || !content) {
      return res.status(400).json({ error: 'Missing required fields' })
    }

    if (title.length > 50) {
      return res.status(400).json({ error: 'Title too long (max 50 characters)' })
    }

    if (content.length > 5000) {
      return res
        .status(400)
        .json({ error: 'Content too long (max 5000 characters)' })
    }

    const data = readData()
    const newBook = {
      id: randomUUID(),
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

app.put('/api/books/:id', (req, res) => {
  try {
    const data = readData()
    const index = data.books.findIndex((b) => b.id === req.params.id)
    if (index === -1) {
      return res.status(404).json({ error: 'Book not found' })
    }

    const { title, category, content, spineColor } = req.body

    if (title && title.length > 50) {
      return res.status(400).json({ error: 'Title too long (max 50 characters)' })
    }

    if (content && content.length > 5000) {
      return res
        .status(400)
        .json({ error: 'Content too long (max 5000 characters)' })
    }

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

app.delete('/api/books/:id', (req, res) => {
  try {
    const data = readData()
    const initialLength = data.books.length

    data.books = data.books.filter((b) => b.id !== req.params.id)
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

import os from 'node:os'

function getNetworkAddress() {
  const interfaces = os.networkInterfaces()
  for (const name of Object.keys(interfaces)) {
    for (const iface of interfaces[name]) {
      if (iface.family === 'IPv4' && !iface.internal) {
        return iface.address
      }
    }
  }
  return 'localhost'
}

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Family Bookshelf Server running at http://localhost:${PORT}`)
  console.log(`Network access: http://${getNetworkAddress()}:${PORT}`)
})
