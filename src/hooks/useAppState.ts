import { useCallback } from 'react';
import { useLocalStorage } from './useLocalStorage';
import type { AppState, Workout, RideLog } from '../types';
import { initialTrainingPlan, initialMilestones, EVENT_DATE } from '../data/trainingPlan';
import { updateMilestones } from '../utils/milestones';

const STORAGE_KEY = 'vatterrundan-tracker-state';

const getInitialState = (): AppState => ({
  trainingWeeks: initialTrainingPlan,
  rideLogs: [],
  milestones: initialMilestones,
  settings: {
    darkMode: false,
    eventDate: EVENT_DATE,
  },
});

export const useAppState = () => {
  const [state, setState] = useLocalStorage<AppState>(STORAGE_KEY, getInitialState());

  const updateWorkout = useCallback(
    (workoutId: string, updates: Partial<Workout>) => {
      setState({
        ...state,
        trainingWeeks: state.trainingWeeks.map(week => ({
          ...week,
          workouts: week.workouts.map(workout =>
            workout.id === workoutId ? { ...workout, ...updates } : workout
          ),
        })),
      });
    },
    [state, setState]
  );

  const completeWorkout = useCallback(
    (workoutId: string, data: {
      actualDuration?: number;
      actualDistance?: number;
      rpe?: number;
      fuelingPracticed?: boolean;
      hydrationSuccess?: boolean;
      comfortIssues?: string;
      workoutNotes?: string;
    }) => {
      const updatedState = {
        ...state,
        trainingWeeks: state.trainingWeeks.map(week => ({
          ...week,
          workouts: week.workouts.map(workout =>
            workout.id === workoutId
              ? {
                  ...workout,
                  completed: true,
                  completedDate: new Date().toISOString(),
                  ...data,
                }
              : workout
          ),
        })),
      };

      // Update milestones
      updatedState.milestones = updateMilestones(
        updatedState.milestones,
        updatedState.trainingWeeks,
        updatedState.rideLogs
      );

      setState(updatedState);
    },
    [state, setState]
  );

  const uncompleteWorkout = useCallback(
    (workoutId: string) => {
      updateWorkout(workoutId, {
        completed: false,
        actualDuration: undefined,
        actualDistance: undefined,
        rpe: undefined,
        fuelingPracticed: undefined,
        hydrationSuccess: undefined,
        comfortIssues: undefined,
        workoutNotes: undefined,
        completedDate: undefined,
      });
    },
    [updateWorkout]
  );

  const addRideLog = useCallback(
    (rideLog: Omit<RideLog, 'id'>) => {
      const newLog: RideLog = {
        ...rideLog,
        id: `ride-${Date.now()}`,
      };

      const updatedState = {
        ...state,
        rideLogs: [...state.rideLogs, newLog],
      };

      // Update milestones
      updatedState.milestones = updateMilestones(
        updatedState.milestones,
        updatedState.trainingWeeks,
        updatedState.rideLogs
      );

      setState(updatedState);
    },
    [state, setState]
  );

  const deleteRideLog = useCallback(
    (rideId: string) => {
      setState({
        ...state,
        rideLogs: state.rideLogs.filter(log => log.id !== rideId),
      });
    },
    [state, setState]
  );

  const toggleDarkMode = useCallback(() => {
    setState({
      ...state,
      settings: {
        ...state.settings,
        darkMode: !state.settings.darkMode,
      },
    });
  }, [state, setState]);

  const resetData = useCallback(() => {
    if (window.confirm('Are you sure you want to reset all data? This cannot be undone.')) {
      setState(getInitialState());
    }
  }, [setState]);

  return {
    state,
    updateWorkout,
    completeWorkout,
    uncompleteWorkout,
    addRideLog,
    deleteRideLog,
    toggleDarkMode,
    resetData,
  };
};
