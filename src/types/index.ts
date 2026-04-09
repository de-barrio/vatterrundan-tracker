export interface Workout {
  id: string;
  weekNumber: number;
  day: string;
  type: 'easy' | 'moderate' | 'recovery' | 'tempo' | 'long' | 'steady' | 'rest';
  targetDurationMin?: number;
  targetDurationMax?: number;
  targetDistanceKm?: number;
  notes: string;
  completed: boolean;
  actualDuration?: number;
  actualDistance?: number;
  rpe?: number; // 1-10 scale
  fuelingPracticed?: boolean;
  hydrationSuccess?: boolean;
  comfortIssues?: string;
  workoutNotes?: string;
  completedDate?: string;
}

export interface TrainingWeek {
  weekNumber: number;
  workouts: Workout[];
}

export interface RideLog {
  id: string;
  date: string;
  rideType: string;
  planned: boolean;
  workoutId?: string; // Link to planned workout if applicable
  distance: number;
  duration: number;
  elevation?: number;
  rpe: number;
  fuelingSuccess: boolean;
  hydrationSuccess: boolean;
  comfortIssues?: string;
  notes?: string;
}

export interface ReadinessStatus {
  level: 'strong' | 'moderate' | 'low';
  percentage: number;
  longestRide: number;
  completedSessions: number;
  totalSessions: number;
  completionRate: number;
  gaps: string[];
  strengths: string[];
}

export interface Milestone {
  id: string;
  name: string;
  description: string;
  achieved: boolean;
  achievedDate?: string;
  targetValue?: number;
}

export interface AppState {
  trainingWeeks: TrainingWeek[];
  rideLogs: RideLog[];
  milestones: Milestone[];
  settings: {
    darkMode: boolean;
    eventDate: string;
  };
}
