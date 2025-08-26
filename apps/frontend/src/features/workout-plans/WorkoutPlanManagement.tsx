import React, { useState, useEffect } from 'react';
import { WorkoutPlan } from '../types/workoutPlan';
import { workoutPlanService } from './api/workoutPlanService';
import WorkoutPlanList from './WorkoutPlanList';
import WorkoutPlanForm from './WorkoutPlanForm';

const WorkoutPlanManagement: React.FC = () => {
  const [workoutPlans, setWorkoutPlans] = useState<WorkoutPlan[]>([]);
  const [editingPlan, setEditingPlan] = useState<WorkoutPlan | undefined>(undefined);
  const [showForm, setShowForm] = useState(false);

  // Mock tenant_id for now
  const currentTenantId = 'trainer123';

  useEffect(() => {
    fetchWorkoutPlans();
  }, []);

  const fetchWorkoutPlans = async () => {
    try {
      const fetchedPlans = await workoutPlanService.getWorkoutPlans(currentTenantId);
      setWorkoutPlans(fetchedPlans);
    } catch (error) {
      console.error('Error fetching workout plans:', error);
    }
  };

  const handleAddWorkoutPlan = async (plan: Omit<WorkoutPlan, 'id' | 'createdAt' | 'updatedAt'>) => {
    try {
      await workoutPlanService.addWorkoutPlan(plan);
      fetchWorkoutPlans();
      setShowForm(false);
    } catch (error) {
      console.error('Error adding workout plan:', error);
    }
  };

  const handleUpdateWorkoutPlan = async (plan: WorkoutPlan) => {
    try {
      await workoutPlanService.updateWorkoutPlan(plan);
      fetchWorkoutPlans();
      setEditingPlan(undefined);
      setShowForm(false);
    } catch (error) {
      console.error('Error updating workout plan:', error);
    }
  };

  const handleDeleteWorkoutPlan = async (id: string) => {
    try {
      await workoutPlanService.deleteWorkoutPlan(id);
      fetchWorkoutPlans();
    } catch (error) {
      console.error('Error deleting workout plan:', error);
    }
  };

  const handleEditClick = (plan: WorkoutPlan) => {
    setEditingPlan(plan);
    setShowForm(true);
  };

  const handleCancelForm = () => {
    setEditingPlan(undefined);
    setShowForm(false);
  };

  return (
    <div>
      <h1>Workout Plan Management</h1>
      {!showForm && <button onClick={() => setShowForm(true)}>Create New Workout Plan</button>}

      {showForm ? (
        <WorkoutPlanForm
          plan={editingPlan}
          onSubmit={editingPlan ? handleUpdateWorkoutPlan : handleAddWorkoutPlan}
          onCancel={handleCancelForm}
        />
      ) : (
        <WorkoutPlanList
          workoutPlans={workoutPlans}
          onEdit={handleEditClick}
          onDelete={handleDeleteWorkoutPlan}
        />
      )}
    </div>
  );
};

export default WorkoutPlanManagement;
