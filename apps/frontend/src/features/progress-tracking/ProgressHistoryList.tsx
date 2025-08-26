import React from 'react';
import { ProgressEntry } from '../types/progress';

interface ProgressHistoryListProps {
  entries: ProgressEntry[];
  onEdit: (entry: ProgressEntry) => void;
  onDelete: (id: string) => void;
}

const ProgressHistoryList: React.FC<ProgressHistoryListProps> = ({ entries, onEdit, onDelete }) => {
  return (
    <div>
      <h2>Progress History</h2>
      {entries.length === 0 ? (
        <p>No progress entries found.</p>
      ) : (
        <ul>
          {entries.map((entry) => (
            <li key={entry.id}>
              <p>Date: {new Date(entry.date).toLocaleDateString()}</p>
              {entry.weight && <p>Weight: {entry.weight} kg</p>}
              {entry.reps && <p>Reps: {entry.reps}</p>}
              {entry.notes && <p>Notes: {entry.notes}</p>}
              {entry.photoUrl && <img src={entry.photoUrl} alt="Progress" style={{ maxWidth: '100px' }} />}
              <button onClick={() => onEdit(entry)}>Edit</button>
              <button onClick={() => onDelete(entry.id)}>Delete</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default ProgressHistoryList;
