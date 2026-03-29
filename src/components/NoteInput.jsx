import React, { useState } from 'react';

const MAX_TITLE_LENGTH = 50;
const MIN_BODY_LENGTH = 10;

function NoteInput({ onAdd }) {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [error, setError] = useState('');

  const titleLength = title.length;
  const remainingChars = MAX_TITLE_LENGTH - titleLength;

  // TODO [Skilled]: Handler untuk mengubah input judul
  const onTitleChangeHandler = (event) => {
    const value = event.target.value;
    if (value.length <= MAX_TITLE_LENGTH) {
      setTitle(value);
    }
  };

  // TODO [Skilled]: Handler untuk mengubah input isi
  const onBodyChangeHandler = (event) => {
    setBody(event.target.value);
  };

  // TODO [Basic]: Handler untuk submit form
  const onSubmitHandler = (event) => {
    event.preventDefault();

    // Validasi: minimal 10 karakter untuk body
    if (body.length < MIN_BODY_LENGTH) {
      setError(`Isi catatan minimal harus ${MIN_BODY_LENGTH} karakter`);
      return;
    }

    if (!title.trim() || !body.trim()) {
      setError('Judul dan isi catatan tidak boleh kosong');
      return;
    }

    // Submit catatan
    onAdd({ title, body });

    // Reset form setelah submit berhasil
    setTitle('');
    setBody('');
    setError('');
  };

  return (
    <div className="note-input" data-testid="note-input">
      <form onSubmit={onSubmitHandler} data-testid="note-input-form">
        <input
          type="text"
          className="note-input__title"
          placeholder="Judul catatan..."
          value={title}
          onChange={onTitleChangeHandler}
          data-testid="note-input-title-field"
        />
        <span
          data-testid="note-input-title-remaining"
          className="note-input__title__char-limit"
        >
          {remainingChars} karakter tersisa
        </span>
        <textarea
          className="note-input__body"
          placeholder="Tuliskan catatanmu di sini..."
          value={body}
          onChange={onBodyChangeHandler}
          data-testid="note-input-body-field"
        />
        {/* TODO [Advanced]: Pesan error validasi */}
        {error && (
          <p className="note-input__feedback--error" data-testid="note-input-error">
            {error}
          </p>
        )}
        <button
          type="submit"
          className="note-input__submit-button"
          data-testid="note-input-submit-button"
        >
          Tambah Catatan
        </button>
      </form>
    </div>
  );
}

export default NoteInput;
