export interface Exercise {
  id: string;
  name: string;
  sets: number;
  reps: number;
  notes?: string;
}

export interface WorkoutPlan {
  id: string;
  tenantId: string;
  name: string;
  description?: string;
  exercises: Exercise[];
  createdAt: string;
  updatedAt: string;
}
