import type { TrainingWeek, RideLog, ReadinessStatus } from '../types';
import {
  getTotalPlannedRides,
  getTotalCompletedRides,
  getLongestRide,
  hasBackToBackWeekend,
  countFuelingPractice,
} from './calculations';

export const calculateReadiness = (
  weeks: TrainingWeek[],
  rideLogs: RideLog[]
): ReadinessStatus => {
  const totalPlanned = getTotalPlannedRides(weeks);
  const totalCompleted = getTotalCompletedRides(weeks);
  const completionRate = totalPlanned > 0 ? (totalCompleted / totalPlanned) * 100 : 0;
  const longestRide = getLongestRide(weeks, rideLogs);
  const hasBackToBack = hasBackToBackWeekend(weeks);
  const fuelingCount = countFuelingPractice(weeks);

  const gaps: string[] = [];
  const strengths: string[] = [];

  // Check longest ride
  if (longestRide >= 180) {
    strengths.push('Completed a 180+ km ride');
  } else if (longestRide >= 150) {
    gaps.push('Need to complete a 180 km ride');
  } else if (longestRide >= 130) {
    gaps.push('Need to complete rides over 150 km');
  } else {
    gaps.push('No long rides over 130 km completed yet');
  }

  // Check back-to-back weekend
  if (hasBackToBack) {
    strengths.push('Completed back-to-back weekend rides');
  } else {
    gaps.push('No back-to-back weekend completed');
  }

  // Check fueling practice
  if (fuelingCount >= 3) {
    strengths.push('Well-practiced with fueling strategy');
  } else if (fuelingCount > 0) {
    gaps.push(`Only ${fuelingCount} ride(s) with fueling practice`);
  } else {
    gaps.push('No fueling practice logged');
  }

  // Check completion rate
  if (completionRate >= 75) {
    strengths.push('Excellent training consistency');
  } else if (completionRate >= 60) {
    strengths.push('Good training consistency');
  } else if (completionRate < 50) {
    gaps.push('Low training consistency – try to hit more planned sessions');
  }

  // Check for missed long rides
  const longRides = weeks
    .flatMap(w => w.workouts)
    .filter(w => w.type === 'long' && (w.targetDistanceKm || 0) >= 100);
  const completedLongRides = longRides.filter(w => w.completed);
  const missedLongRides = longRides.length - completedLongRides.length;

  if (missedLongRides > 3) {
    gaps.push(`Missed ${missedLongRides} long rides – these are critical`);
  }

  // Determine readiness level
  let level: 'strong' | 'moderate' | 'low';
  let percentage: number;

  if (completionRate >= 75 && longestRide >= 180) {
    level = 'strong';
    percentage = 90 + Math.min(10, Math.floor(completionRate - 75));
  } else if (completionRate >= 60 && longestRide >= 130) {
    level = 'moderate';
    percentage = 60 + Math.floor((completionRate - 60) / 2) + Math.floor((longestRide - 130) / 10);
  } else {
    level = 'low';
    percentage = Math.min(50, Math.floor(completionRate / 2) + Math.floor(longestRide / 10));
  }

  return {
    level,
    percentage: Math.min(100, percentage),
    longestRide,
    completedSessions: totalCompleted,
    totalSessions: totalPlanned,
    completionRate: Math.round(completionRate),
    gaps,
    strengths,
  };
};
