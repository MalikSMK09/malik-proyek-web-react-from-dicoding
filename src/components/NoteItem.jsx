import React from 'react';
import NoteActionButton from './NoteActionButton';

function NoteItem({ note, onDelete, onArchive }) {
  // TODO [Advanced]: Fungsi untuk menandai teks yang cocok dengan pencarian
  const highlightText = (text, searchKeyword) => {
    if (!searchKeyword.trim()) {
      return text;
    }
    const regex = new RegExp(`(${searchKeyword})`, 'gi');
    const parts = text.split(regex);
    return parts.map((part, index) =>
      regex.test(part) ? (
        <mark key={index}>{part}</mark>
      ) : (
        part
      )
    );
  };

  // Format tanggal
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('id-ID', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <div className="note-item" data-testid="note-item">
      <div className="note-item__content" data-testid="note-item-content">
        <h3
          className="note-item__title"
          data-testid="note-item-title"
        >
          {highlightText(note.title, '')}
        </h3>
        <p
          className="note-item__date"
          data-testid="note-item-date"
        >
          {formatDate(note.createdAt)}
        </p>
        <p
          className="note-item__body"
          data-testid="note-item-body"
        >
          {highlightText(note.body, '')}
        </p>
      </div>
      <div className="note-item__action" data-testid="note-item-action">
        <NoteActionButton
          variant="delete"
          onClick={() => onDelete(note.id)}
          dataTestId="note-item-delete-button"
        />
        <NoteActionButton
          variant="archive"
          isArchived={note.archived}
          onClick={() => onArchive(note.id)}
          dataTestId="note-item-archive-button"
        />
      </div>
    </div>
  );
}

export default NoteItem;
