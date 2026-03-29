import React, { useMemo } from 'react';
import NoteItem from './NoteItem';

function NotesList({ activeNotes, archivedNotes, onDelete, onArchive }) {
  // TODO [Advanced]: Kelompokkan catatan berdasarkan bulan-tahun
  const groupNotesByMonthYear = (notes) => {
    const grouped = {};
    notes.forEach((note) => {
      const date = new Date(note.createdAt);
      const monthYear = `${date.getMonth()}-${date.getFullYear()}`;
      if (!grouped[monthYear]) {
        grouped[monthYear] = [];
      }
      grouped[monthYear].push(note);
    });
    return grouped;
  };

  // Format nama bulan untuk ditampilkan
  const formatMonthName = (monthYear) => {
    const [month, year] = monthYear.split('-');
    const monthNames = [
      'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
      'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
    ];
    return `${monthNames[parseInt(month)]} ${year}`;
  };

  const groupedActiveNotes = useMemo(
    () => groupNotesByMonthYear(activeNotes),
    [activeNotes]
  );

  const groupedArchivedNotes = useMemo(
    () => groupNotesByMonthYear(archivedNotes),
    [archivedNotes]
  );

  // Render grup catatan
  const renderGroupedNotes = (groupedNotes) => {
    const groupKeys = Object.keys(groupedNotes).sort((a, b) => {
      const [aMonth, aYear] = a.split('-').map(Number);
      const [bMonth, bYear] = b.split('-').map(Number);
      return bYear - aYear || bMonth - aMonth;
    });

    return groupKeys.map((groupKey) => (
      <section
        key={groupKey}
        data-testid={`${groupKey}-group`}
        className="notes-list__group"
      >
        <h3 className="notes-list__group-title">
          {formatMonthName(groupKey)}
          <span
            data-testid={`${groupKey}-group-count`}
            className="notes-list__group-count"
          >
            ({groupedNotes[groupKey].length} catatan)
          </span>
        </h3>
        <div className="notes-list">
          {groupedNotes[groupKey].map((note) => (
            <NoteItem
              key={note.id}
              note={note}
              onDelete={onDelete}
              onArchive={onArchive}
            />
          ))}
        </div>
      </section>
    ));
  };

  return (
    <div className="notes-list-container">
      {/* Bagian Catatan Aktif */}
      <section className="active-notes" data-testid="active-notes-list">
        <h2 className="active-notes__title">
          Catatan Aktif ({activeNotes.length})
        </h2>
        {activeNotes.length === 0 ? (
          <div
            data-testid="active-notes-list-empty"
            className="notes-list__empty-message"
          >
            <p>Tidak ada catatan aktif</p>
          </div>
        ) : (
          <div className="notes-list">
            {activeNotes.map((note) => (
              <NoteItem
                key={note.id}
                note={note}
                onDelete={onDelete}
                onArchive={onArchive}
              />
            ))}
          </div>
        )}
      </section>

      {/* Bagian Catatan Arsip */}
      {archivedNotes.length > 0 && (
        <>
          <h2 className="archived-notes__title" data-testid="archived-notes-section">
            Arsip ({archivedNotes.length})
          </h2>
          <section
            className="archived-notes"
            data-testid="archived-notes-list"
          >
            {archivedNotes.length === 0 ? (
              <div
                data-testid="archived-notes-list-empty"
                className="notes-list__empty-message"
              >
                <p>Tidak ada catatan arsip</p>
              </div>
            ) : (
              <div className="notes-list">
                {archivedNotes.map((note) => (
                  <NoteItem
                    key={note.id}
                    note={note}
                    onDelete={onDelete}
                    onArchive={onArchive}
                  />
                ))}
              </div>
            )}
          </section>
        </>
      )}
    </div>
  );
}

export default NotesList;
