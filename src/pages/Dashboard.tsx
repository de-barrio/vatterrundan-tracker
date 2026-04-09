import React from 'react';
import { useAppState } from '../hooks/useAppState';
import { Card } from '../components/common/Card';
import { Badge } from '../components/common/Badge';
import { ProgressBar } from '../components/common/ProgressBar';
import {
  calculateDaysUntilEvent,
  getCurrentWeek,
  getTotalPlannedRides,
  getTotalCompletedRides,
  getTotalPlannedKm,
  getTotalActualKm,
  getLongestRide,
} from '../utils/calculations';
import { calculateReadiness } from '../utils/readiness';
import { format, parseISO } from 'date-fns';

export const Dashboard: React.FC = () => {
  const { state } = useAppState();
  const { trainingWeeks, rideLogs, milestones, settings } = state;

  const daysUntil = calculateDaysUntilEvent(settings.eventDate);
  const currentWeek = getCurrentWeek(settings.eventDate);
  const totalPlanned = getTotalPlannedRides(trainingWeeks);
  const totalCompleted = getTotalCompletedRides(trainingWeeks);
  const plannedKm = getTotalPlannedKm(trainingWeeks);
  const actualKm = getTotalActualKm(trainingWeeks, rideLogs);
  const longestRide = getLongestRide(trainingWeeks, rideLogs);
  const readiness = calculateReadiness(trainingWeeks, rideLogs);

  const getReadinessColor = (level: string) => {
    switch (level) {
      case 'strong':
        return 'success';
      case 'moderate':
        return 'warning';
      case 'low':
        return 'danger';
      default:
        return 'neutral';
    }
  };

  const getReadinessMessage = (level: string) => {
    switch (level) {
      case 'strong':
        return 'You are on track! Keep up the great work.';
      case 'moderate':
        return 'You are making good progress, but stay consistent.';
      case 'low':
        return 'You need to step up training to be ready.';
      default:
        return 'Start logging workouts to see your readiness.';
    }
  };

  const achievedMilestones = milestones.filter(m => m.achieved);

  return (
    <div className="space-y-6">
      {/* Event Countdown */}
      <Card>
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            {daysUntil} days
          </h2>
          <p className="text-gray-600 dark:text-gray-400">until Vätternrundan</p>
          <p className="text-sm text-gray-500 dark:text-gray-500 mt-1">
            {format(parseISO(settings.eventDate), 'EEEE, MMMM d, yyyy')}
          </p>
        </div>
      </Card>

      {/* Readiness Status */}
      <Card>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Readiness Status
        </h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-gray-700 dark:text-gray-300 font-medium">Overall:</span>
            <Badge variant={getReadinessColor(readiness.level)} size="lg">
              {readiness.level.toUpperCase()}
            </Badge>
          </div>
          <ProgressBar
            value={readiness.percentage}
            variant={getReadinessColor(readiness.level) === 'success' ? 'success' : getReadinessColor(readiness.level) === 'warning' ? 'warning' : 'danger'}
            height="lg"
          />
          <p className="text-sm text-gray-600 dark:text-gray-400 text-center">
            {getReadinessMessage(readiness.level)}
          </p>
        </div>
      </Card>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <div className="text-center">
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Current Week</p>
            <p className="text-3xl font-bold text-primary-600 dark:text-primary-400">
              {currentWeek}
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">of 9</p>
          </div>
        </Card>

        <Card>
          <div className="text-center">
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Completed Rides</p>
            <p className="text-3xl font-bold text-primary-600 dark:text-primary-400">
              {totalCompleted}
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
              of {totalPlanned} planned ({readiness.completionRate}%)
            </p>
          </div>
        </Card>

        <Card>
          <div className="text-center">
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Total Distance</p>
            <p className="text-3xl font-bold text-primary-600 dark:text-primary-400">
              {Math.round(actualKm)}
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
              of {Math.round(plannedKm)} km planned
            </p>
          </div>
        </Card>

        <Card>
          <div className="text-center">
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Longest Ride</p>
            <p className="text-3xl font-bold text-primary-600 dark:text-primary-400">
              {Math.round(longestRide)}
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">km</p>
          </div>
        </Card>
      </div>

      {/* Strengths and Gaps */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Strengths */}
        {readiness.strengths.length > 0 && (
          <Card>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3 flex items-center">
              <span className="mr-2">💪</span>
              Strengths
            </h3>
            <ul className="space-y-2">
              {readiness.strengths.map((strength, index) => (
                <li key={index} className="flex items-start text-sm text-gray-700 dark:text-gray-300">
                  <span className="text-green-500 mr-2">✓</span>
                  {strength}
                </li>
              ))}
            </ul>
          </Card>
        )}

        {/* Gaps */}
        {readiness.gaps.length > 0 && (
          <Card>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3 flex items-center">
              <span className="mr-2">⚠️</span>
              Areas to Focus
            </h3>
            <ul className="space-y-2">
              {readiness.gaps.map((gap, index) => (
                <li key={index} className="flex items-start text-sm text-gray-700 dark:text-gray-300">
                  <span className="text-yellow-500 mr-2">!</span>
                  {gap}
                </li>
              ))}
            </ul>
          </Card>
        )}
      </div>

      {/* Milestones */}
      {achievedMilestones.length > 0 && (
        <Card>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
            <span className="mr-2">🏆</span>
            Confidence Builders
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {achievedMilestones.map((milestone) => (
              <div
                key={milestone.id}
                className="flex items-center p-3 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800"
              >
                <span className="text-2xl mr-3">✓</span>
                <div>
                  <p className="font-medium text-green-900 dark:text-green-100">
                    {milestone.name}
                  </p>
                  <p className="text-xs text-green-700 dark:text-green-300">
                    {milestone.achievedDate && format(parseISO(milestone.achievedDate), 'MMM d')}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
};
