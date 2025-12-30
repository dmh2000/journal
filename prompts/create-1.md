# Memory Journal PWA

Create a progressive web application (PWA) called "memory-journal" for personal journaling about memory-related experiences. The app runs locally without authentication.

## Project Structure

```
memory-journal/
├── client/          # Vite frontend
├── server/          # Express backend
└── package.json     # Workspace root (npm workspaces)
```

## Core Requirements

### Journal Entries
- Each entry has: unique UUID, creation timestamp (ISO 8601 to the second), and text content (plain text, no character limit)
- Entries are immutable once created (no edit or delete functionality)
- Entries display newest-first in the list view

### User Actions
1. **Create Entry**: Button opens a modal with a textarea; submit saves and closes
2. **View Entries**: Scrollable list showing timestamp and content preview (first 100 chars)
3. **Export Markdown**: Download button generates `journal.md` with format:
   ```markdown
   # Memory Journal

   ## December 29, 2024 at 3:45:22 PM
   Entry content here...

   ## December 28, 2024 at 10:12:05 AM
   Entry content here...
   ```

## Frontend (client/)

**Stack**: Vite, vanilla TypeScript, TailwindCSS

**PWA Requirements**:
- Service worker for offline access to cached entries
- Web app manifest with 192x192 and 512x512 icons
- Installable on Linux, Windows, Android

**Visual Design** (Futuristic Steampunk):
- Background: `supermassive-black-hole.webp` (fixed, cover)
- Color palette: brass/copper (#B87333), dark bronze (#4A3728), cream (#F5E6C8), cyan accents (#00CED1)
- UI elements: rounded corners with subtle metallic borders, semi-transparent dark panels
- Typography: monospace or serif for headers, clean sans-serif for body
- Animations: subtle glow on hover, smooth fade transitions between views (300ms)

**Responsive**: Mobile-first, works on phone, tablet, and desktop

## Backend (server/)

**Stack**: Express, TypeScript, SQLite (better-sqlite3 for sync API)

**API Endpoints**:
```
GET    /api/entries          # List all entries (newest first)
POST   /api/entries          # Create entry { content: string }
GET    /api/entries/export   # Download journal.md file
GET    /api/health           # Health check
```

**Database Schema**:
```sql
CREATE TABLE entries (
  id TEXT PRIMARY KEY,
  content TEXT NOT NULL,
  created_at TEXT NOT NULL  -- ISO 8601 timestamp
);
CREATE INDEX idx_created_at ON entries(created_at DESC);
```

**Configuration**:
- Server port: 3000 (configurable via PORT env var)
- Database file: `./data/journal.db` (auto-created)
- CORS: Allow localhost origins for development

## Development

**Scripts** (from workspace root):
```bash
npm install           # Install all dependencies
npm run dev           # Run both client (5173) and backend (3000) concurrently
npm run build         # Build client for production
npm run start         # Run production server (serves built client)
```

## Notes
- No authentication required
- All data stored locally in SQLite
- Client proxies /api requests to backend in development
