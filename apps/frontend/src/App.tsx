import React from 'react';
import { StudentManagement } from './features/students';
import { WorkoutPlanManagement } from './features/workout-plans';
import { ProgressTrackingManagement } from './features/progress-tracking';
import { MessagingInterface } from './features/messaging';
import { PaymentManagement } from './features/payment-management';
import './App.css';

function App() {
  return (
    <div className="App">
      <StudentManagement />
      <WorkoutPlanManagement />
      <ProgressTrackingManagement />
      <MessagingInterface />
      <PaymentManagement />
    </div>
  );
}

export default App;