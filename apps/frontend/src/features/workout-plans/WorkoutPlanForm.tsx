import React, { useState, useEffect } from 'react';
import { WorkoutPlan, Exercise } from '../types/workoutPlan';

interface WorkoutPlanFormProps {
  plan?: WorkoutPlan;
  onSubmit: (plan: Omit<WorkoutPlan, 'id' | 'createdAt' | 'updatedAt'> | WorkoutPlan) => void;
  onCancel: () => void;
}

const WorkoutPlanForm: React.FC<WorkoutPlanFormProps> = ({ plan, onSubmit, onCancel }) => {
  const [name, setName] = useState(plan?.name || '');
  const [description, setDescription] = useState(plan?.description || '');
  const [exercises, setExercises] = useState<Exercise[]>(plan?.exercises || []);

  useEffect(() => {
    if (plan) {
      setName(plan.name);
      setDescription(plan.description || '');
      setExercises(plan.exercises || []);
    } else {
      setName('');
      setDescription('');
      setExercises([]);
    }
  }, [plan]);

  const handleExerciseChange = (index: number, field: keyof Exercise, value: string | number) => {
    const newExercises = [...exercises];
    // @ts-ignore
    newExercises[index][field] = value;
    setExercises(newExercises);
  };

  const handleAddExercise = () => {
    setExercises([...exercises, { id: `ex-${Date.now()}`, name: '', sets: 0, reps: 0 }]);
  };

  const handleRemoveExercise = (index: number) => {
    const newExercises = exercises.filter((_, i) => i !== index);
    setExercises(newExercises);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      alert('Workout plan name is required.');
      return;
    }

    const submittedPlan: Omit<WorkoutPlan, 'id' | 'createdAt' | 'updatedAt'> | WorkoutPlan = {
      name,
      description,
      exercises,
      tenantId: 'trainer123', // Mock tenant_id for now
    };

    if (plan) {
      (submittedPlan as WorkoutPlan).id = plan.id;
      (submittedPlan as WorkoutPlan).createdAt = plan.createdAt;
      (submittedPlan as WorkoutPlan).updatedAt = new Date().toISOString();
    }

    onSubmit(submittedPlan);
  };

  return (
    <div>
      <h2>{plan ? 'Edit Workout Plan' : 'Create New Workout Plan'}</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Name:</label>
          <input type="text" value={name} onChange={(e) => setName(e.target.value)} />
        </div>
        <div>
          <label>Description:</label>
          <textarea value={description} onChange={(e) => setDescription(e.target.value)} />
        </div>
        <h3>Exercises:</h3>
        {exercises.map((exercise, index) => (
          <div key={exercise.id || index} style={{ border: '1px solid #ccc', padding: '10px', margin: '10px 0' }}>
            <label>Exercise Name:</label>
            <input
              type="text"
              value={exercise.name}
              onChange={(e) => handleExerciseChange(index, 'name', e.target.value)}
            />
            <label>Sets:</label>
            <input
              type="number"
              value={exercise.sets}
              onChange={(e) => handleExerciseChange(index, 'sets', parseInt(e.target.value))}
            />
            <label>Reps:</label>
            <input
              type="number"
              value={exercise.reps}
              onChange={(e) => handleExerciseChange(index, 'reps', parseInt(e.target.value))}
            />
            <label>Notes:</label>
            <input
              type="text"
              value={exercise.notes || ''}
              onChange={(e) => handleExerciseChange(index, 'notes', e.target.value)}
            />
            <button type="button" onClick={() => handleRemoveExercise(index)}>Remove Exercise</button>
          </div>
        ))}
        <button type="button" onClick={handleAddExercise}>Add Exercise</button>
        <div>
          <button type="submit">{plan ? 'Update Plan' : 'Create Plan'}</button>
          <button type="button" onClick={onCancel}>Cancel</button>
        </div>
      </form>
    </div>
  );
};

export default WorkoutPlanForm;
