import React, { useState, useEffect } from 'react';
import { ProgressEntry } from '../types/progress';
import { progressService } from './api/progressService';
import ProgressHistoryList from './ProgressHistoryList';
import ProgressEntryForm from './ProgressEntryForm';

const ProgressTrackingManagement: React.FC = () => {
  const [progressEntries, setProgressEntries] = useState<ProgressEntry[]>([]);
  const [editingEntry, setEditingEntry] = useState<ProgressEntry | undefined>(undefined);
  const [showForm, setShowForm] = useState(false);

  // Mock studentId for now
  const currentStudentId = 'student123';

  useEffect(() => {
    fetchProgressEntries();
  }, []);

  const fetchProgressEntries = async () => {
    try {
      const fetchedEntries = await progressService.getProgressEntries(currentStudentId);
      setProgressEntries(fetchedEntries);
    } catch (error) {
      console.error('Error fetching progress entries:', error);
    }
  };

  const handleAddProgressEntry = async (entry: Omit<ProgressEntry, 'id' | 'createdAt' | 'updatedAt'>) => {
    try {
      await progressService.addProgressEntry(entry);
      fetchProgressEntries();
      setShowForm(false);
    } catch (error) {
      console.error('Error adding progress entry:', error);
    }
  };

  const handleUpdateProgressEntry = async (entry: ProgressEntry) => {
    try {
      await progressService.updateProgressEntry(entry);
      fetchProgressEntries();
      setEditingEntry(undefined);
      setShowForm(false);
    } catch (error) {
      console.error('Error updating progress entry:', error);
    }
  };

  const handleDeleteProgressEntry = async (id: string) => {
    try {
      await progressService.deleteProgressEntry(id);
      fetchProgressEntries();
    } catch (error) {
      console.error('Error deleting progress entry:', error);
    }
  };

  const handleEditClick = (entry: ProgressEntry) => {
    setEditingEntry(entry);
    setShowForm(true);
  };

  const handleCancelForm = () => {
    setEditingEntry(undefined);
    setShowForm(false);
  };

  return (
    <div>
      <h1>Progress Tracking Management (for Student: {currentStudentId})</h1>
      {!showForm && <button onClick={() => setShowForm(true)}>Add New Progress Entry</button>}

      {showForm ? (
        <ProgressEntryForm
          entry={editingEntry}
          studentId={currentStudentId}
          onSubmit={editingEntry ? handleUpdateProgressEntry : handleAddProgressEntry}
          onCancel={handleCancelForm}
        />
      ) : (
        <ProgressHistoryList
          entries={progressEntries}
          onEdit={handleEditClick}
          onDelete={handleDeleteProgressEntry}
        />
      )}
    </div>
  );
};

export default ProgressTrackingManagement;
