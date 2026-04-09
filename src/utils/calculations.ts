import { differenceInDays, parseISO } from 'date-fns';
import type { TrainingWeek, RideLog } from '../types';

export const calculateDaysUntilEvent = (eventDate: string): number => {
  const today = new Date();
  const event = parseISO(eventDate);
  return differenceInDays(event, today);
};

export const getCurrentWeek = (eventDate: string, totalWeeks: number = 9): number => {
  const daysUntil = calculateDaysUntilEvent(eventDate);
  const totalDays = totalWeeks * 7;
  const daysElapsed = totalDays - daysUntil;
  const currentWeek = Math.ceil(daysElapsed / 7);
  return Math.max(1, Math.min(currentWeek, totalWeeks));
};

export const getTotalPlannedRides = (weeks: TrainingWeek[]): number => {
  return weeks.reduce((total, week) => {
    return total + week.workouts.filter(w => w.type !== 'rest').length;
  }, 0);
};

export const getTotalCompletedRides = (weeks: TrainingWeek[]): number => {
  return weeks.reduce((total, week) => {
    return total + week.workouts.filter(w => w.completed && w.type !== 'rest').length;
  }, 0);
};

export const getTotalPlannedKm = (weeks: TrainingWeek[]): number => {
  return weeks.reduce((total, week) => {
    return total + week.workouts.reduce((weekTotal, workout) => {
      return weekTotal + (workout.targetDistanceKm || 0);
    }, 0);
  }, 0);
};

export const getTotalActualKm = (weeks: TrainingWeek[], rideLogs: RideLog[]): number => {
  // Sum from completed workouts
  const workoutKm = weeks.reduce((total, week) => {
    return total + week.workouts.reduce((weekTotal, workout) => {
      return weekTotal + (workout.completed && workout.actualDistance ? workout.actualDistance : 0);
    }, 0);
  }, 0);

  // Add unplanned rides
  const unplannedKm = rideLogs
    .filter(log => !log.planned)
    .reduce((total, log) => total + log.distance, 0);

  return workoutKm + unplannedKm;
};

export const getLongestRide = (weeks: TrainingWeek[], rideLogs: RideLog[]): number => {
  // Check completed workouts
  const workoutMax = weeks.reduce((max, week) => {
    return week.workouts.reduce((weekMax, workout) => {
      if (workout.completed && workout.actualDistance) {
        return Math.max(weekMax, workout.actualDistance);
      }
      return weekMax;
    }, max);
  }, 0);

  // Check ride logs
  const rideLogMax = rideLogs.reduce((max, log) => {
    return Math.max(max, log.distance);
  }, 0);

  return Math.max(workoutMax, rideLogMax);
};

export const getCompletionRateByWeek = (weeks: TrainingWeek[]): number[] => {
  return weeks.map(week => {
    const totalWorkouts = week.workouts.filter(w => w.type !== 'rest').length;
    const completedWorkouts = week.workouts.filter(w => w.completed && w.type !== 'rest').length;
    return totalWorkouts > 0 ? (completedWorkouts / totalWorkouts) * 100 : 0;
  });
};

export const getWeeklyDistance = (weeks: TrainingWeek[]): { week: number; planned: number; actual: number }[] => {
  return weeks.map(week => {
    const planned = week.workouts.reduce((total, w) => total + (w.targetDistanceKm || 0), 0);
    const actual = week.workouts.reduce((total, w) => {
      return total + (w.completed && w.actualDistance ? w.actualDistance : 0);
    }, 0);
    return {
      week: week.weekNumber,
      planned,
      actual,
    };
  });
};

export const getLongestRideProgression = (weeks: TrainingWeek[]): { week: number; distance: number }[] => {
  let maxSoFar = 0;
  return weeks.map(week => {
    const weekMax = week.workouts.reduce((max, workout) => {
      if (workout.completed && workout.actualDistance) {
        return Math.max(max, workout.actualDistance);
      }
      return max;
    }, 0);
    maxSoFar = Math.max(maxSoFar, weekMax);
    return {
      week: week.weekNumber,
      distance: maxSoFar,
    };
  });
};

export const hasBackToBackWeekend = (weeks: TrainingWeek[]): boolean => {
  for (const week of weeks) {
    const saturday = week.workouts.find(w => w.day === 'Saturday' && w.completed);
    const sunday = week.workouts.find(w => w.day === 'Sunday' && w.completed);
    if (saturday && sunday) {
      return true;
    }
  }
  return false;
};

export const countFuelingPractice = (weeks: TrainingWeek[]): number => {
  return weeks.reduce((count, week) => {
    return count + week.workouts.filter(w => w.completed && w.fuelingPracticed).length;
  }, 0);
};

export const getSessionsByType = (weeks: TrainingWeek[]): Record<string, number> => {
  const counts: Record<string, number> = {
    easy: 0,
    moderate: 0,
    recovery: 0,
    tempo: 0,
    long: 0,
    steady: 0,
  };

  weeks.forEach(week => {
    week.workouts.forEach(workout => {
      if (workout.completed && workout.type !== 'rest') {
        counts[workout.type] = (counts[workout.type] || 0) + 1;
      }
    });
  });

  return counts;
};
