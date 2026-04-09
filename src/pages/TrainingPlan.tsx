import React, { useState } from 'react';
import { useAppState } from '../hooks/useAppState';
import { Card } from '../components/common/Card';
import { Badge } from '../components/common/Badge';
import { Button } from '../components/common/Button';
import type { Workout } from '../types';
import { WorkoutModal } from '../components/TrainingPlan/WorkoutModal';

export const TrainingPlan: React.FC = () => {
  const { state } = useAppState();
  const { trainingWeeks } = state;
  const [selectedWorkout, setSelectedWorkout] = useState<Workout | null>(null);
  const [expandedWeeks, setExpandedWeeks] = useState<Set<number>>(new Set([1, 2]));

  const toggleWeek = (weekNumber: number) => {
    const newExpanded = new Set(expandedWeeks);
    if (newExpanded.has(weekNumber)) {
      newExpanded.delete(weekNumber);
    } else {
      newExpanded.add(weekNumber);
    }
    setExpandedWeeks(newExpanded);
  };

  const getWorkoutTypeColor = (type: Workout['type']): 'success' | 'warning' | 'danger' | 'info' | 'neutral' => {
    switch (type) {
      case 'long':
        return 'danger';
      case 'tempo':
        return 'warning';
      case 'steady':
        return 'info';
      case 'moderate':
        return 'info';
      case 'easy':
        return 'success';
      case 'recovery':
        return 'success';
      case 'rest':
        return 'neutral';
      default:
        return 'neutral';
    }
  };

  const getWeekCompletion = (weekNumber: number) => {
    const week = trainingWeeks.find(w => w.weekNumber === weekNumber);
    if (!week) return 0;
    const totalWorkouts = week.workouts.filter(w => w.type !== 'rest').length;
    const completedWorkouts = week.workouts.filter(w => w.completed && w.type !== 'rest').length;
    return totalWorkouts > 0 ? Math.round((completedWorkouts / totalWorkouts) * 100) : 0;
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">9-Week Training Plan</h2>
        <div className="flex gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setExpandedWeeks(new Set(trainingWeeks.map(w => w.weekNumber)))}
          >
            Expand All
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setExpandedWeeks(new Set())}
          >
            Collapse All
          </Button>
        </div>
      </div>

      {trainingWeeks.map((week) => {
        const isExpanded = expandedWeeks.has(week.weekNumber);
        const completion = getWeekCompletion(week.weekNumber);

        return (
          <Card key={week.weekNumber} className="overflow-hidden">
            {/* Week Header */}
            <div
              className="flex justify-between items-center cursor-pointer"
              onClick={() => toggleWeek(week.weekNumber)}
            >
              <div className="flex items-center gap-4 flex-1">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Week {week.weekNumber}
                </h3>
                <div className="flex-1 max-w-xs">
                  <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-primary-500 transition-all duration-300"
                      style={{ width: `${completion}%` }}
                    />
                  </div>
                </div>
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  {completion}% complete
                </span>
              </div>
              <span className="text-gray-400">
                {isExpanded ? '▼' : '▶'}
              </span>
            </div>

            {/* Week Workouts */}
            {isExpanded && (
              <div className="mt-4 space-y-3 border-t border-gray-200 dark:border-gray-700 pt-4">
                {week.workouts.map((workout) => (
                  <div
                    key={workout.id}
                    className={`flex items-center justify-between p-3 rounded-lg border ${
                      workout.completed
                        ? 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800'
                        : 'bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700'
                    }`}
                  >
                    <div className="flex items-center gap-3 flex-1">
                      <input
                        type="checkbox"
                        checked={workout.completed}
                        onChange={() => {
                          if (workout.completed) {
                            // Handled in modal
                          } else {
                            setSelectedWorkout(workout);
                          }
                        }}
                        className="w-5 h-5 text-primary-500 rounded focus:ring-primary-500"
                      />
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-medium text-gray-900 dark:text-white">
                            {workout.day}
                          </span>
                          <Badge variant={getWorkoutTypeColor(workout.type)} size="sm">
                            {workout.type}
                          </Badge>
                        </div>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {workout.notes}
                        </p>
                        {workout.targetDurationMin && (
                          <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                            Target: {workout.targetDurationMin}
                            {workout.targetDurationMax && `–${workout.targetDurationMax}`} min
                          </p>
                        )}
                        {workout.targetDistanceKm && (
                          <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                            Target: {workout.targetDistanceKm} km
                          </p>
                        )}
                        {workout.completed && (
                          <div className="text-xs text-green-700 dark:text-green-300 mt-1">
                            ✓ Completed: {workout.actualDistance && `${Math.round(workout.actualDistance)} km`}
                            {workout.actualDuration && ` • ${workout.actualDuration} min`}
                            {workout.rpe && ` • RPE ${workout.rpe}/10`}
                          </div>
                        )}
                      </div>
                    </div>
                    {workout.completed && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setSelectedWorkout(workout)}
                      >
                        View
                      </Button>
                    )}
                  </div>
                ))}
              </div>
            )}
          </Card>
        );
      })}

      {selectedWorkout && (
        <WorkoutModal
          workout={selectedWorkout}
          onClose={() => setSelectedWorkout(null)}
        />
      )}
    </div>
  );
};
