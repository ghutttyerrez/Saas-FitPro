import { ProgressEntry } from '../types/progress';

// Mock data for now
let progressEntries: ProgressEntry[] = [];

export const progressService = {
  async getProgressEntries(studentId: string): Promise<ProgressEntry[]> {
    console.log(`Fetching progress entries for student: ${studentId}`);
    // In a real application, this would be an API call
    return progressEntries.filter(entry => entry.studentId === studentId);
  },

  async getProgressEntryById(id: string): Promise<ProgressEntry | undefined> {
    console.log(`Fetching progress entry by ID: ${id}`);
    // In a real application, this would be an API call
    return progressEntries.find(entry => entry.id === id);
  },

  async addProgressEntry(entry: Omit<ProgressEntry, 'id' | 'createdAt' | 'updatedAt'>): Promise<ProgressEntry> {
    console.log('Adding new progress entry:', entry);
    const newEntry: ProgressEntry = {
      ...entry,
      id: `pe-${Date.now()}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    progressEntries.push(newEntry);
    return newEntry;
  },

  async updateProgressEntry(entry: ProgressEntry): Promise<ProgressEntry> {
    console.log('Updating progress entry:', entry);
    const index = progressEntries.findIndex(p => p.id === entry.id);
    if (index > -1) {
      progressEntries[index] = { ...entry, updatedAt: new Date().toISOString() };
      return progressEntries[index];
    }
    throw new Error('Progress entry not found');
  },

  async deleteProgressEntry(id: string): Promise<void> {
    console.log(`Deleting progress entry with ID: ${id}`);
    progressEntries = progressEntries.filter(entry => entry.id !== id);
  },
};
