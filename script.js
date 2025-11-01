// Elementos principales
const noteInput = document.getElementById('noteInput');
const addNoteBtn = document.getElementById('addNoteBtn');
const notesContainer = document.getElementById('notesContainer');
const searchInput = document.getElementById('searchInput');
const toggleTheme = document.getElementById('toggleTheme');

// Cargar datos del localStorage
let notes = JSON.parse(localStorage.getItem('notes')) || [];
let isDarkMode = localStorage.getItem('theme') === 'dark';

// Aplicar tema
if (isDarkMode) document.body.classList.add('dark');
toggleTheme.textContent = isDarkMode ? '☀️' : '🌙';

function saveNotes() {
  localStorage.setItem('notes', JSON.stringify(notes));
}

function renderNotes(filter = '') {
  notesContainer.innerHTML = '';
  const filteredNotes = notes.filter(n => n.text.toLowerCase().includes(filter.toLowerCase()));
  
  if (filteredNotes.length === 0) {
    notesContainer.innerHTML = '<p style="text-align:center; color:gray;">Sin notas.</p>';
    return;
  }

  filteredNotes.forEach(note => {
    const div = document.createElement('div');
    div.className = 'note';
    div.innerHTML = `
      <p>${note.text}</p>
      <small>${new Date(note.date).toLocaleString()}</small>
      <div class="actions">
        <button class="edit-btn" onclick="editNote(${note.id})">Editar</button>
        <button class="delete-btn" onclick="deleteNote(${note.id})">🗑</button>
      </div>
    `;
    notesContainer.appendChild(div);
  });
}

addNoteBtn.addEventListener('click', () => {
  const text = noteInput.value.trim();
  if (text === '') return alert('Escribe una nota primero.');
  
  const newNote = {
    id: Date.now(),
    text,
    date: new Date().toISOString()
  };
  
  notes.unshift(newNote);
  saveNotes();
  renderNotes();
  noteInput.value = '';
});

function deleteNote(id) {
  if (!confirm('¿Eliminar esta nota?')) return;
  notes = notes.filter(n => n.id !== id);
  saveNotes();
  renderNotes(searchInput.value);
}

function editNote(id) {
  const note = notes.find(n => n.id === id);
  const newText = prompt('Edita tu nota:', note.text);
  if (newText === null) return;
  note.text = newText.trim();
  note.date = new Date().toISOString();
  saveNotes();
  renderNotes(searchInput.value);
}

// Buscar notas
searchInput.addEventListener('input', e => {
  renderNotes(e.target.value);
});

// Cambiar tema
toggleTheme.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  isDarkMode = document.body.classList.contains('dark');
  toggleTheme.textContent = isDarkMode ? '☀️' : '🌙';
  localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
});

// Render inicial
renderNotes();