import React from 'react';

function NoteSearch({ onSearch }) {
  // TODO [Skilled]: Handler untuk mengubah input pencarian
  const onSearchChangeHandler = (event) => {
    onSearch(event.target.value);
  };

  return (
    <div className="note-search" data-testid="note-search">
      <input
        type="text"
        placeholder="Cari catatan..."
        onChange={onSearchChangeHandler}
        data-testid="note-search-input"
      />
    </div>
  );
}

export default NoteSearch;
