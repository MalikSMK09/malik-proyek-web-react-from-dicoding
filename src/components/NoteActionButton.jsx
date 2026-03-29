import React from 'react';

// TODO [Skilled]: Komponen reusable untuk tombol aksi
function NoteActionButton({ variant, onClick, isArchived, dataTestId }) {
  const getButtonConfig = () => {
    switch (variant) {
      case 'delete':
        return {
          className: 'note-item__delete-button',
          label: 'Hapus',
          'data-testid': dataTestId,
        };
      case 'archive':
        return {
          className: `note-item__archive-button ${isArchived ? 'archived' : ''}`,
          label: isArchived ? 'Pindahkan' : 'Arsipkan',
          'data-testid': dataTestId,
        };
      default:
        return {
          className: '',
          label: '',
          'data-testid': '',
        };
    }
  };

  const config = getButtonConfig();

  return (
    <button
      className={config.className}
      onClick={onClick}
      data-testid={config['data-testid']}
      type="button"
    >
      {config.label}
    </button>
  );
}

export default NoteActionButton;
