import type { TrainingWeek, RideLog, Milestone } from '../types';
import {
  getLongestRide,
  hasBackToBackWeekend,
  countFuelingPractice,
} from './calculations';

export const updateMilestones = (
  milestones: Milestone[],
  weeks: TrainingWeek[],
  rideLogs: RideLog[]
): Milestone[] => {
  const updated = [...milestones];
  const longestRide = getLongestRide(weeks, rideLogs);
  const hasBackToBack = hasBackToBackWeekend(weeks);
  const fuelingCount = countFuelingPractice(weeks);

  // Update distance milestones
  updated.forEach(milestone => {
    if (milestone.id === 'first-100km' && !milestone.achieved && longestRide >= 100) {
      milestone.achieved = true;
      milestone.achievedDate = findAchievementDate(weeks, rideLogs, 100);
    }
    if (milestone.id === 'first-150km' && !milestone.achieved && longestRide >= 150) {
      milestone.achieved = true;
      milestone.achievedDate = findAchievementDate(weeks, rideLogs, 150);
    }
    if (milestone.id === 'first-180km' && !milestone.achieved && longestRide >= 180) {
      milestone.achieved = true;
      milestone.achievedDate = findAchievementDate(weeks, rideLogs, 180);
    }
    if (milestone.id === 'back-to-back-weekend' && !milestone.achieved && hasBackToBack) {
      milestone.achieved = true;
      milestone.achievedDate = findBackToBackDate(weeks);
    }
    if (milestone.id === 'fueling-practice' && !milestone.achieved && fuelingCount >= 3) {
      milestone.achieved = true;
      milestone.achievedDate = findFuelingAchievementDate(weeks);
    }
    if (milestone.id === 'consistency-week' && !milestone.achieved) {
      const perfectWeek = findPerfectWeek(weeks);
      if (perfectWeek) {
        milestone.achieved = true;
        milestone.achievedDate = new Date().toISOString();
      }
    }
  });

  return updated;
};

const findAchievementDate = (
  weeks: TrainingWeek[],
  rideLogs: RideLog[],
  targetDistance: number
): string => {
  // Check workouts
  for (const week of weeks) {
    for (const workout of week.workouts) {
      if (workout.completed && (workout.actualDistance || 0) >= targetDistance) {
        return workout.completedDate || new Date().toISOString();
      }
    }
  }

  // Check ride logs
  const matchingLog = rideLogs.find(log => log.distance >= targetDistance);
  return matchingLog?.date || new Date().toISOString();
};

const findBackToBackDate = (weeks: TrainingWeek[]): string => {
  for (const week of weeks) {
    const saturday = week.workouts.find(w => w.day === 'Saturday' && w.completed);
    const sunday = week.workouts.find(w => w.day === 'Sunday' && w.completed);
    if (saturday && sunday) {
      return sunday.completedDate || new Date().toISOString();
    }
  }
  return new Date().toISOString();
};

const findFuelingAchievementDate = (weeks: TrainingWeek[]): string => {
  let count = 0;
  for (const week of weeks) {
    for (const workout of week.workouts) {
      if (workout.completed && workout.fuelingPracticed) {
        count++;
        if (count === 3) {
          return workout.completedDate || new Date().toISOString();
        }
      }
    }
  }
  return new Date().toISOString();
};

const findPerfectWeek = (weeks: TrainingWeek[]): number | null => {
  for (const week of weeks) {
    const plannedWorkouts = week.workouts.filter(w => w.type !== 'rest');
    const completedWorkouts = plannedWorkouts.filter(w => w.completed);
    if (plannedWorkouts.length > 0 && plannedWorkouts.length === completedWorkouts.length) {
      return week.weekNumber;
    }
  }
  return null;
};
