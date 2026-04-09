import React, { useState } from 'react';
import type { Workout } from '../../types';
import { useAppState } from '../../hooks/useAppState';
import { Button } from '../common/Button';

interface WorkoutModalProps {
  workout: Workout;
  onClose: () => void;
}

export const WorkoutModal: React.FC<WorkoutModalProps> = ({ workout, onClose }) => {
  const { completeWorkout, uncompleteWorkout } = useAppState();

  const [formData, setFormData] = useState({
    actualDistance: workout.actualDistance?.toString() || '',
    actualDuration: workout.actualDuration?.toString() || '',
    rpe: workout.rpe?.toString() || '5',
    fuelingPracticed: workout.fuelingPracticed || false,
    hydrationSuccess: workout.hydrationSuccess || false,
    comfortIssues: workout.comfortIssues || '',
    workoutNotes: workout.workoutNotes || '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    completeWorkout(workout.id, {
      actualDistance: formData.actualDistance ? parseFloat(formData.actualDistance) : undefined,
      actualDuration: formData.actualDuration ? parseInt(formData.actualDuration) : undefined,
      rpe: parseInt(formData.rpe),
      fuelingPracticed: formData.fuelingPracticed,
      hydrationSuccess: formData.hydrationSuccess,
      comfortIssues: formData.comfortIssues || undefined,
      workoutNotes: formData.workoutNotes || undefined,
    });
    onClose();
  };

  const handleUncomplete = () => {
    if (window.confirm('Mark this workout as incomplete?')) {
      uncompleteWorkout(workout.id);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white dark:bg-gray-800 rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                {workout.completed ? 'Workout Details' : 'Log Workout'}
              </h2>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                Week {workout.weekNumber} • {workout.day} • {workout.type}
              </p>
            </div>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 text-2xl"
            >
              ×
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Distance */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Distance (km) {workout.targetDistanceKm && `• Target: ${workout.targetDistanceKm} km`}
              </label>
              <input
                type="number"
                step="0.1"
                value={formData.actualDistance}
                onChange={(e) => setFormData({ ...formData, actualDistance: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500"
                placeholder="Enter distance"
              />
            </div>

            {/* Duration */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Duration (minutes) {workout.targetDurationMin && `• Target: ${workout.targetDurationMin}${workout.targetDurationMax ? `–${workout.targetDurationMax}` : ''} min`}
              </label>
              <input
                type="number"
                value={formData.actualDuration}
                onChange={(e) => setFormData({ ...formData, actualDuration: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500"
                placeholder="Enter duration"
              />
            </div>

            {/* RPE */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                RPE (Rate of Perceived Exertion): {formData.rpe}/10
              </label>
              <input
                type="range"
                min="1"
                max="10"
                value={formData.rpe}
                onChange={(e) => setFormData({ ...formData, rpe: e.target.value })}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mt-1">
                <span>Very Easy</span>
                <span>Moderate</span>
                <span>Maximum</span>
              </div>
            </div>

            {/* Checkboxes */}
            <div className="space-y-2">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={formData.fuelingPracticed}
                  onChange={(e) => setFormData({ ...formData, fuelingPracticed: e.target.checked })}
                  className="w-4 h-4 text-primary-500 rounded focus:ring-primary-500"
                />
                <span className="ml-2 text-sm text-gray-700 dark:text-gray-300">
                  Practiced fueling strategy
                </span>
              </label>
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={formData.hydrationSuccess}
                  onChange={(e) => setFormData({ ...formData, hydrationSuccess: e.target.checked })}
                  className="w-4 h-4 text-primary-500 rounded focus:ring-primary-500"
                />
                <span className="ml-2 text-sm text-gray-700 dark:text-gray-300">
                  Hydration was adequate
                </span>
              </label>
            </div>

            {/* Comfort Issues */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Comfort Issues (optional)
              </label>
              <input
                type="text"
                value={formData.comfortIssues}
                onChange={(e) => setFormData({ ...formData, comfortIssues: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500"
                placeholder="e.g., saddle discomfort, hand numbness"
              />
            </div>

            {/* Notes */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Notes (optional)
              </label>
              <textarea
                value={formData.workoutNotes}
                onChange={(e) => setFormData({ ...formData, workoutNotes: e.target.value })}
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500"
                placeholder="Any observations or thoughts about this workout..."
              />
            </div>

            {/* Buttons */}
            <div className="flex gap-2 pt-4">
              {workout.completed ? (
                <>
                  <Button type="button" variant="danger" onClick={handleUncomplete}>
                    Mark Incomplete
                  </Button>
                  <Button type="button" variant="secondary" onClick={onClose} fullWidth>
                    Close
                  </Button>
                </>
              ) : (
                <>
                  <Button type="submit" variant="primary" fullWidth>
                    Save Workout
                  </Button>
                  <Button type="button" variant="secondary" onClick={onClose}>
                    Cancel
                  </Button>
                </>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
