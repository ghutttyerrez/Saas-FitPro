import React, { useState, useEffect } from 'react';
import { ProgressEntry } from '../types/progress';

interface ProgressEntryFormProps {
  entry?: ProgressEntry;
  studentId: string;
  onSubmit: (entry: Omit<ProgressEntry, 'id' | 'createdAt' | 'updatedAt'> | ProgressEntry) => void;
  onCancel: () => void;
}

const ProgressEntryForm: React.FC<ProgressEntryFormProps> = ({ entry, studentId, onSubmit, onCancel }) => {
  const [date, setDate] = useState(entry?.date.split('T')[0] || new Date().toISOString().split('T')[0]);
  const [weight, setWeight] = useState<number | undefined>(entry?.weight);
  const [reps, setReps] = useState<number | undefined>(entry?.reps);
  const [notes, setNotes] = useState(entry?.notes || '');
  const [photoUrl, setPhotoUrl] = useState(entry?.photoUrl || '');

  useEffect(() => {
    if (entry) {
      setDate(entry.date.split('T')[0]);
      setWeight(entry.weight);
      setReps(entry.reps);
      setNotes(entry.notes || '');
      setPhotoUrl(entry.photoUrl || '');
    } else {
      setDate(new Date().toISOString().split('T')[0]);
      setWeight(undefined);
      setReps(undefined);
      setNotes('');
      setPhotoUrl('');
    }
  }, [entry]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const submittedEntry: Omit<ProgressEntry, 'id' | 'createdAt' | 'updatedAt'> | ProgressEntry = {
      studentId,
      date: new Date(date).toISOString(),
      weight,
      reps,
      notes,
      photoUrl,
    };

    if (entry) {
      (submittedEntry as ProgressEntry).id = entry.id;
      (submittedEntry as ProgressEntry).createdAt = entry.createdAt;
      (submittedEntry as ProgressEntry).updatedAt = new Date().toISOString();
    }

    onSubmit(submittedEntry);
  };

  return (
    <div>
      <h2>{entry ? 'Edit Progress Entry' : 'Add New Progress Entry'}</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Date:</label>
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} required />
        </div>
        <div>
          <label>Weight (kg):</label>
          <input type="number" value={weight || ''} onChange={(e) => setWeight(parseFloat(e.target.value))} />
        </div>
        <div>
          <label>Reps:</label>
          <input type="number" value={reps || ''} onChange={(e) => setReps(parseInt(e.target.value))} />
        </div>
        <div>
          <label>Notes:</label>
          <textarea value={notes} onChange={(e) => setNotes(e.target.value)} />
        </div>
        <div>
          <label>Photo URL:</label>
          <input type="text" value={photoUrl} onChange={(e) => setPhotoUrl(e.target.value)} />
        </div>
        <div>
          <button type="submit">{entry ? 'Update Entry' : 'Add Entry'}</button>
          <button type="button" onClick={onCancel}>Cancel</button>
        </div>
      </form>
    </div>
  );
};

export default ProgressEntryForm;
