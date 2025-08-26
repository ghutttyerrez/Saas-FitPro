import React from 'react';
import { WorkoutPlan } from '../types/workoutPlan';

interface WorkoutPlanListProps {
  workoutPlans: WorkoutPlan[];
  onEdit: (plan: WorkoutPlan) => void;
  onDelete: (id: string) => void;
}

const WorkoutPlanList: React.FC<WorkoutPlanListProps> = ({ workoutPlans, onEdit, onDelete }) => {
  return (
    <div>
      <h2>Workout Plans</h2>
      {workoutPlans.length === 0 ? (
        <p>No workout plans found.</p>
      ) : (
        <ul>
          {workoutPlans.map((plan) => (
            <li key={plan.id}>
              <h3>{plan.name}</h3>
              <p>{plan.description}</p>
              <button onClick={() => onEdit(plan)}>Edit</button>
              <button onClick={() => onDelete(plan.id)}>Delete</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default WorkoutPlanList;
