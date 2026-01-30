function saveNote() { //NuEVO FORMATO COMMIT
    const noteInput = document.getElementById('noteInput');
    const note = noteInput.value;
    if (note) {
        let notes = JSON.parse(localStorage.getItem('notes')) || [];
        notes.push(note);
        localStorage.setItem('notes', JSON.stringify(notes));
        noteInput.value = '';
        document.getElementById('contador-caracteres').textContent = 'Caracteres: 0';
        displayNotes();
    } else {
        alert('Por favor, escribe una nota antes de guardar.');
    }
}

function deleteNote(index) {
    let notes = JSON.parse(localStorage.getItem('notes')) || [];
    notes.splice(index, 1);
    localStorage.setItem('notes', JSON.stringify(notes));
    displayNotes();
}

function displayNotes() {
    const notesList = document.getElementById('notesList');
    const filterInput = document.getElementById('filterInput');
    const filterText = filterInput.value.toLowerCase();
    
    notesList.innerHTML = '';
    let notes = JSON.parse(localStorage.getItem('notes')) || [];
    
    const filteredNotes = notes.filter(note => 
        note.toLowerCase().includes(filterText)
    );
    
    filteredNotes.forEach((note, filteredIndex) => {
        const originalIndex = notes.indexOf(note);
        const noteItem = document.createElement('div');
        noteItem.className = 'note-item';
        noteItem.innerHTML = `
            <span>${note}</span>
            <button class="delete-btn" onclick="deleteNote(${originalIndex})">Eliminar</button>
        `;
        notesList.appendChild(noteItem);
    });
}

window.addEventListener('DOMContentLoaded', function() {
    displayNotes();
    const filterInput = document.getElementById('filterInput');
    filterInput.addEventListener('input', displayNotes);
    
    const noteInput = document.getElementById('noteInput');
    noteInput.addEventListener('input', function() {
        const contadorElement = document.getElementById('contador-caracteres');
        contadorElement.textContent = 'Caracteres: ' + noteInput.value.length;
    });
});
