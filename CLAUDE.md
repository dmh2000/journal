# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

memory-journal is a Progressive Web Application (PWA) for personal journaling focused on memory-related entries. It runs locally without authentication.

## Development Commands

```bash
npm install        # Install all dependencies
npm run dev        # Run frontend (5173) and backend (3000) concurrently
npm run build      # Build client for production
npm run start      # Run production server (serves built client)
```

## Project Structure

```
journal/
├── client/         # Vite frontend (TypeScript, TailwindCSS v4)
│   ├── src/main.ts # App entry point and UI logic
│   └── public/     # Static assets (icons, background image)
├── server/         # Express backend (TypeScript)
│   ├── src/index.ts  # API routes
│   └── src/db.ts     # SQLite database layer
└── package.json    # npm workspaces root
```

## API Endpoints

- `GET /api/entries` - List all entries (newest first)
- `POST /api/entries` - Create entry `{ content: string }`
- `GET /api/entries/export` - Download journal.md
- `GET /api/health` - Health check

## Key Design Decisions

- Entries are immutable (no update/delete)
- Database: SQLite at `server/data/journal.db`
- TailwindCSS v4 with `@tailwindcss/vite` plugin (uses `@theme` for custom properties)
- PWA uses vite-plugin-pwa with Workbox for offline caching
