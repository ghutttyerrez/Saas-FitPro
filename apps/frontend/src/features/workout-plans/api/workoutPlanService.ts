import { WorkoutPlan } from '../types/workoutPlan';

// Mock data for now
let workoutPlans: WorkoutPlan[] = [];

export const workoutPlanService = {
  async getWorkoutPlans(tenantId: string): Promise<WorkoutPlan[]> {
    console.log(`Fetching workout plans for tenant: ${tenantId}`);
    // In a real application, this would be an API call
    return workoutPlans.filter(plan => plan.tenantId === tenantId);
  },

  async getWorkoutPlanById(id: string): Promise<WorkoutPlan | undefined> {
    console.log(`Fetching workout plan by ID: ${id}`);
    // In a real application, this would be an API call
    return workoutPlans.find(plan => plan.id === id);
  },

  async addWorkoutPlan(plan: Omit<WorkoutPlan, 'id' | 'createdAt' | 'updatedAt'>): Promise<WorkoutPlan> {
    console.log('Adding new workout plan:', plan);
    const newPlan: WorkoutPlan = {
      ...plan,
      id: `wp-${Date.now()}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    workoutPlans.push(newPlan);
    return newPlan;
  },

  async updateWorkoutPlan(plan: WorkoutPlan): Promise<WorkoutPlan> {
    console.log('Updating workout plan:', plan);
    const index = workoutPlans.findIndex(p => p.id === plan.id);
    if (index > -1) {
      workoutPlans[index] = { ...plan, updatedAt: new Date().toISOString() };
      return workoutPlans[index];
    }
    throw new Error('Workout plan not found');
  },

  async deleteWorkoutPlan(id: string): Promise<void> {
    console.log(`Deleting workout plan with ID: ${id}`);
    workoutPlans = workoutPlans.filter(plan => plan.id !== id);
  },
};
