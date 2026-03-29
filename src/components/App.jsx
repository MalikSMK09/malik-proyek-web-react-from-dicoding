import React, { useState, useMemo } from 'react';
import NoteInput from './NoteInput';
import NotesList from './NotesList';
import NoteSearch from './NoteSearch';
import initialNotes from '../data/notes';

function App() {
  const [notes, setNotes] = useState(initialNotes);
  const [searchKeyword, setSearchKeyword] = useState('');

  // TODO [Basic]: Handler untuk menambah catatan baru
  const onAddHandler = (note) => {
    setNotes((prevNotes) => [
      {
        id: `notes-${Date.now()}`,
        ...note,
        createdAt: new Date().toISOString(),
        archived: false,
      },
      ...prevNotes,
    ]);
  };

  // TODO [Basic]: Handler untuk menghapus catatan menggunakan filter
  const onDeleteHandler = (id) => {
    setNotes((prevNotes) => prevNotes.filter((note) => note.id !== id));
  };

  // TODO [Advanced]: Handler untuk mengarsipkan/menghapus arsip catatan
  const onArchiveHandler = (id) => {
    setNotes((prevNotes) =>
      prevNotes.map((note) =>
        note.id === id ? { ...note, archived: !note.archived } : note
      )
    );
  };

  // TODO [Skilled]: Handler untuk mengubah keyword pencarian
  const onSearchHandler = (keyword) => {
    setSearchKeyword(keyword);
  };

  // TODO [Skilled]: Filter catatan berdasarkan searchKeyword (case-insensitive)
  const filteredNotes = useMemo(() => {
    if (!searchKeyword.trim()) {
      return notes;
    }
    const keyword = searchKeyword.toLowerCase();
    return notes.filter(
      (note) =>
        note.title.toLowerCase().includes(keyword) ||
        note.body.toLowerCase().includes(keyword)
    );
  }, [notes, searchKeyword]);

  // TODO [Advanced]: Pisahkan catatan aktif dan arsip
  const activeNotes = filteredNotes.filter((note) => !note.archived);
  const archivedNotes = filteredNotes.filter((note) => note.archived);

  return (
    <div className="note-app" data-testid="note-app">
      <header className="note-app__header" data-testid="note-app-header">
        <h1>Aplikasi Catatan Pribadi</h1>
      </header>
      <div className="note-app__body" data-testid="note-app-body">
        <NoteInput onAdd={onAddHandler} />
        <NoteSearch onSearch={onSearchHandler} />
        <NotesList
          activeNotes={activeNotes}
          archivedNotes={archivedNotes}
          onDelete={onDeleteHandler}
          onArchive={onArchiveHandler}
        />
      </div>
    </div>
  );
}

export default App;
