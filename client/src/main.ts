import './style.css';

interface Entry {
  id: string;
  content: string;
  created_at: string;
}

const API_BASE = '/api';

async function fetchEntries(): Promise<Entry[]> {
  const response = await fetch(`${API_BASE}/entries`);
  if (!response.ok) throw new Error('Failed to fetch entries');
  return response.json();
}

async function createEntry(content: string): Promise<Entry> {
  const response = await fetch(`${API_BASE}/entries`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ content })
  });
  if (!response.ok) throw new Error('Failed to create entry');
  return response.json();
}

function formatDate(isoString: string): string {
  const date = new Date(isoString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
}

function formatTime(isoString: string): string {
  const date = new Date(isoString);
  return date.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    second: '2-digit',
    hour12: true
  });
}

function truncate(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength).trim() + '...';
}

function escapeHtml(text: string): string {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

function renderApp(): void {
  const app = document.getElementById('app');
  if (!app) return;

  app.innerHTML = `
    <header class="p-4 md:p-6">
      <div class="max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <h1 class="header-title text-3xl md:text-4xl font-bold text-cyan">Memory Journal</h1>
        <div class="flex gap-3">
          <button id="btn-new" class="btn">New Entry</button>
          <button id="btn-export" class="btn btn-secondary">Export</button>
        </div>
      </div>
    </header>

    <main class="flex-1 p-4 md:p-6 overflow-auto">
      <div id="entries-container" class="max-w-4xl mx-auto space-y-4">
        <div class="text-center text-cream/60 py-8">Loading entries...</div>
      </div>
    </main>

    <div id="modal" class="modal-backdrop">
      <div class="modal-content panel p-6 w-full max-w-lg mx-4">
        <h2 class="text-xl font-bold text-cyan mb-4 font-serif">New Journal Entry</h2>
        <textarea
          id="entry-content"
          class="w-full mb-4"
          placeholder="Write your thoughts here..."
          rows="6"
        ></textarea>
        <div class="flex justify-end gap-3">
          <button id="btn-cancel" class="btn btn-secondary">Cancel</button>
          <button id="btn-save" class="btn">Save Entry</button>
        </div>
      </div>
    </div>
  `;

  attachEventListeners();
  loadEntries();
}

function attachEventListeners(): void {
  const btnNew = document.getElementById('btn-new');
  const btnExport = document.getElementById('btn-export');
  const btnCancel = document.getElementById('btn-cancel');
  const btnSave = document.getElementById('btn-save');
  const modal = document.getElementById('modal');
  const textarea = document.getElementById('entry-content') as HTMLTextAreaElement;

  btnNew?.addEventListener('click', () => {
    modal?.classList.add('active');
    textarea?.focus();
  });

  btnCancel?.addEventListener('click', () => {
    modal?.classList.remove('active');
    if (textarea) textarea.value = '';
  });

  modal?.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.classList.remove('active');
      if (textarea) textarea.value = '';
    }
  });

  btnSave?.addEventListener('click', async () => {
    const content = textarea?.value.trim();
    if (!content) return;

    btnSave.textContent = 'Saving...';
    btnSave.setAttribute('disabled', 'true');

    try {
      await createEntry(content);
      modal?.classList.remove('active');
      if (textarea) textarea.value = '';
      await loadEntries();
    } catch (error) {
      console.error('Error saving entry:', error);
      alert('Failed to save entry. Please try again.');
    } finally {
      btnSave.textContent = 'Save Entry';
      btnSave.removeAttribute('disabled');
    }
  });

  btnExport?.addEventListener('click', () => {
    window.location.href = `${API_BASE}/entries/export`;
  });

  // Handle Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal?.classList.contains('active')) {
      modal.classList.remove('active');
      if (textarea) textarea.value = '';
    }
  });
}

async function loadEntries(): Promise<void> {
  const container = document.getElementById('entries-container');
  if (!container) return;

  try {
    const entries = await fetchEntries();

    if (entries.length === 0) {
      container.innerHTML = `
        <div class="panel p-8 text-center">
          <p class="text-cream/80 text-lg mb-2">No entries yet</p>
          <p class="text-cream/60">Click "New Entry" to create your first journal entry.</p>
        </div>
      `;
      return;
    }

    container.innerHTML = entries.map((entry, index) => `
      <article class="entry-card fade-in" style="animation-delay: ${index * 50}ms">
        <div class="flex flex-col md:flex-row md:items-center justify-between mb-2 gap-1">
          <time class="text-cyan font-semibold">${formatDate(entry.created_at)}</time>
          <span class="text-cream/60 text-sm">${formatTime(entry.created_at)}</span>
        </div>
        <p class="text-cream/90 whitespace-pre-wrap">${escapeHtml(entry.content)}</p>
      </article>
    `).join('');
  } catch (error) {
    console.error('Error loading entries:', error);
    container.innerHTML = `
      <div class="panel p-8 text-center">
        <p class="text-brass text-lg mb-2">Failed to load entries</p>
        <p class="text-cream/60 mb-4">Please make sure the server is running.</p>
        <button onclick="location.reload()" class="btn btn-secondary">Retry</button>
      </div>
    `;
  }
}

// Meteor animation system
function createMeteorLayer(): void {
  const layer = document.createElement('div');
  layer.id = 'meteor-layer';
  document.body.insertBefore(layer, document.getElementById('app'));
}

function spawnMeteor(): void {
  const layer = document.getElementById('meteor-layer');
  if (!layer) return;

  const meteor = document.createElement('div');
  meteor.className = 'meteor';

  // Random starting position (top-right area)
  const startX = 50 + Math.random() * 50; // 50-100% from left
  const startY = Math.random() * 30; // 0-30% from top

  meteor.style.left = `${startX}vw`;
  meteor.style.top = `${startY}vh`;

  // Random duration between 1.5-2.5 seconds
  const duration = 1.5 + Math.random();
  meteor.style.animation = `meteor-fall ${duration}s linear forwards`;

  layer.appendChild(meteor);

  // Remove meteor after animation completes
  setTimeout(() => {
    meteor.remove();
  }, duration * 1000);
}

function scheduleMeteor(): void {
  // Meteor appears every 15 seconds
  const delay = 15 * 1000;

  setTimeout(() => {
    spawnMeteor();
    scheduleMeteor(); // Schedule next meteor
  }, delay);
}

// Register service worker
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch((error) => {
      console.log('ServiceWorker registration failed:', error);
    });
  });
}

// Initialize app
createMeteorLayer();
renderApp();
scheduleMeteor();
