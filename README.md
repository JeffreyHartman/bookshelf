# The Family Bookshelf

A cozy digital bookshelf for sharing love notes, memories, and messages between family members.

## Features

- Add books with titles, categories, and personal messages
- Multiple "rooms" that expand as your collection grows
- Personalized categories (Love Notes, Memories, Apiology, etc.)
- Colorful book spines with a warm, library aesthetic
- Works on desktop, tablet, and mobile

## Quick Start

### Prerequisites

- Node.js 18+

### Installation

1. Install server dependencies:

   ```bash
   cd server
   npm install
   ```

2. Install client dependencies:

   ```bash
   cd client
   npm install
   ```

### Running the App

1. Start the server:

   ```bash
   cd server
   npm run dev
   ```

   The server reads `server/.env` for the port (defaults to `3001`).

2. In a new terminal, start the client:

   ```bash
   cd client
   npm run dev
   ```

3. Open the URL printed by Vite (typically http://localhost:5173)

### Access from Phone/Tablet

1. Make sure your phone is on the same WiFi network as your computer
2. Find your computer's local IP address:
   - Linux: `ip addr`
   - Mac: `ifconfig`
   - Windows: `ipconfig`
3. Start both server and client (commands above)
4. Open `http://<your-ip>:5173` on your phone

## Customization

Edit `server/books.json` to customize:

- Family name
- User names and emojis
- Number of shelves per room
- Slots per shelf

Note: `server/books.json` is created automatically on first server run.

## Tech Stack

- Frontend: Vue 3 + Vite
- State Management: Pinia
- Backend: Express.js
- Database: JSON file storage
- Styling: Pure CSS

## License

Personal project - feel free to adapt for your own family!
