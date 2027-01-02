// src/notes.js — Kişisel Çalışma Notları ve Sağ Panel Modülü

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function getNoteKey(meshName, title) {
  return `atlas-note:${(meshName || title || 'part').toLowerCase()}`;
}

export function attachNoteInput({ noteInput, noteStatus, meshName, title, systemLabel, systemKey, onUpdate }) {
  if (!noteInput) return;

  const noteKey = getNoteKey(meshName, title);
  let savedText = '';
  const rawSaved = localStorage.getItem(noteKey);

  if (rawSaved) {
    try {
      const parsed = JSON.parse(rawSaved);
      savedText = parsed.text || '';
    } catch {
      savedText = rawSaved;
    }
  }

  noteInput.value = savedText;
  if (noteStatus && savedText) noteStatus.innerText = '✓ Kayıtlı';

  noteInput.addEventListener('keydown', (e) => e.stopPropagation());
  noteInput.addEventListener('click', (e) => e.stopPropagation());

  noteInput.addEventListener('input', () => {
    const val = noteInput.value;
    if (val.trim()) {
      localStorage.setItem(noteKey, JSON.stringify({
        text: val,
        title: title || meshName || 'Bilinmeyen Yapı',
        system: systemLabel || 'Anatomi',
        layer: systemKey || '',
        meshName: meshName || ''
      }));
      if (noteStatus) noteStatus.innerText = '✓ Kaydedildi';
    } else {
      localStorage.removeItem(noteKey);
      if (noteStatus) noteStatus.innerText = '';
    }
    if (typeof onUpdate === 'function') onUpdate();
  });
}

export function initNotesDrawer({ onJumpToMesh }) {
  const btnMyNotes = document.getElementById('btn-my-notes');
  const notesDrawer = document.getElementById('notes-drawer');
  const btnCloseNotes = document.getElementById('btn-close-notes');
  const notesListEl = document.getElementById('notes-list');

  function renderNotesDrawer() {
    if (!notesListEl) return;
    notesListEl.innerHTML = '';

    const notes = [];
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (!key || !key.startsWith('atlas-note:')) continue;
      const raw = localStorage.getItem(key);
      if (!raw) continue;

      try {
        const data = JSON.parse(raw);
        if (data && data.text && data.text.trim()) {
          notes.push({ key, ...data });
        }
      } catch {
        if (raw.trim()) {
          notes.push({
            key,
            text: raw,
            title: key.replace('atlas-note:', ''),
            system: 'Anatomi',
            layer: '',
            meshName: key.replace('atlas-note:', '')
          });
        }
      }
    }

    if (notes.length === 0) {
      notesListEl.innerHTML =
        '<div class="notes-empty">Henüz kayıtlı notun yok. Bir parçaya tıklayıp <strong>Özel İncele</strong> içinden not ekleyebilirsin.</div>';
      return;
    }

    notes.forEach((item) => {
      const card = document.createElement('div');
      card.className = 'note-card';
      card.innerHTML = `
        <div class="note-card-top">
          <span class="note-card-system">${escapeHtml(item.system)}</span>
          <button type="button" class="note-card-del" title="Notu Sil">🗑️</button>
        </div>
        <div class="note-card-title" title="Bu parçaya git">${escapeHtml(item.title)}</div>
        <div class="note-card-text">${escapeHtml(item.text)}</div>
      `;

      card.querySelector('.note-card-title').addEventListener('click', () => {
        if (typeof onJumpToMesh === 'function') {
          onJumpToMesh(item.meshName);
        }
        if (notesDrawer) notesDrawer.classList.remove('open');
        if (btnMyNotes) btnMyNotes.classList.remove('active');
      });

      card.querySelector('.note-card-del').addEventListener('click', () => {
        localStorage.removeItem(item.key);
        renderNotesDrawer();
      });

      notesListEl.appendChild(card);
    });
  }

  if (btnMyNotes && notesDrawer) {
    btnMyNotes.addEventListener('click', () => {
      const willOpen = !notesDrawer.classList.contains('open');
      notesDrawer.classList.toggle('open', willOpen);
      btnMyNotes.classList.toggle('active', willOpen);
      if (willOpen) renderNotesDrawer();
    });
  }

  if (btnCloseNotes && notesDrawer) {
    btnCloseNotes.addEventListener('click', () => {
      notesDrawer.classList.remove('open');
      if (btnMyNotes) btnMyNotes.classList.remove('active');
    });
  }

  return { renderNotesDrawer };
}
