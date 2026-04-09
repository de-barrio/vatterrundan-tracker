import React, { useState } from 'react';
import { useAppState } from '../hooks/useAppState';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { Badge } from '../components/common/Badge';
import { format, parseISO } from 'date-fns';
import { RideLogModal } from '../components/RideLog/RideLogModal';

export const RideLog: React.FC = () => {
  const { state, deleteRideLog } = useAppState();
  const { rideLogs, trainingWeeks } = state;
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Get all completed workouts
  const completedWorkouts = trainingWeeks
    .flatMap(week => week.workouts)
    .filter(w => w.completed)
    .sort((a, b) => {
      const dateA = a.completedDate ? new Date(a.completedDate).getTime() : 0;
      const dateB = b.completedDate ? new Date(b.completedDate).getTime() : 0;
      return dateB - dateA;
    });

  // Get unplanned rides
  const unplannedRides = rideLogs.filter(log => !log.planned).sort((a, b) => {
    return new Date(b.date).getTime() - new Date(a.date).getTime();
  });

  const allRides = [
    ...completedWorkouts.map(w => ({
      id: w.id,
      date: w.completedDate || '',
      type: 'Planned',
      rideType: w.type,
      distance: w.actualDistance || 0,
      duration: w.actualDuration || 0,
      rpe: w.rpe,
      fuelingSuccess: w.fuelingPracticed,
      hydrationSuccess: w.hydrationSuccess,
      comfortIssues: w.comfortIssues,
      notes: w.workoutNotes,
      weekNumber: w.weekNumber,
      day: w.day,
    })),
    ...unplannedRides.map(log => ({
      id: log.id,
      date: log.date,
      type: 'Unplanned',
      rideType: log.rideType,
      distance: log.distance,
      duration: log.duration,
      rpe: log.rpe,
      fuelingSuccess: log.fuelingSuccess,
      hydrationSuccess: log.hydrationSuccess,
      comfortIssues: log.comfortIssues,
      notes: log.notes,
      elevation: log.elevation,
    })),
  ].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const handleDeleteUnplanned = (rideId: string) => {
    if (window.confirm('Delete this ride?')) {
      deleteRideLog(rideId);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Ride Log</h2>
        <Button onClick={() => setIsModalOpen(true)}>
          + Add Unplanned Ride
        </Button>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <div className="text-center">
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Total Rides</p>
            <p className="text-3xl font-bold text-primary-600 dark:text-primary-400">
              {allRides.length}
            </p>
          </div>
        </Card>
        <Card>
          <div className="text-center">
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Planned</p>
            <p className="text-3xl font-bold text-green-600 dark:text-green-400">
              {completedWorkouts.length}
            </p>
          </div>
        </Card>
        <Card>
          <div className="text-center">
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Unplanned</p>
            <p className="text-3xl font-bold text-blue-600 dark:text-blue-400">
              {unplannedRides.length}
            </p>
          </div>
        </Card>
      </div>

      {/* Rides List */}
      {allRides.length === 0 ? (
        <Card>
          <div className="text-center py-12">
            <p className="text-gray-500 dark:text-gray-400 text-lg mb-4">
              No rides logged yet
            </p>
            <Button onClick={() => setIsModalOpen(true)}>
              Log Your First Ride
            </Button>
          </div>
        </Card>
      ) : (
        <div className="space-y-3">
          {allRides.map((ride) => (
            <Card key={ride.id}>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <Badge variant={ride.type === 'Planned' ? 'success' : 'info'}>
                      {ride.type}
                    </Badge>
                    {'weekNumber' in ride && (
                      <span className="text-sm text-gray-600 dark:text-gray-400">
                        Week {ride.weekNumber} • {ride.day}
                      </span>
                    )}
                    <span className="text-sm text-gray-500 dark:text-gray-500">
                      {format(parseISO(ride.date), 'MMM d, yyyy')}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-2">
                    <div>
                      <p className="text-xs text-gray-500 dark:text-gray-500">Distance</p>
                      <p className="text-lg font-semibold text-gray-900 dark:text-white">
                        {Math.round(ride.distance)} km
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 dark:text-gray-500">Duration</p>
                      <p className="text-lg font-semibold text-gray-900 dark:text-white">
                        {ride.duration} min
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 dark:text-gray-500">RPE</p>
                      <p className="text-lg font-semibold text-gray-900 dark:text-white">
                        {ride.rpe}/10
                      </p>
                    </div>
                    {'elevation' in ride && ride.elevation && (
                      <div>
                        <p className="text-xs text-gray-500 dark:text-gray-500">Elevation</p>
                        <p className="text-lg font-semibold text-gray-900 dark:text-white">
                          {ride.elevation} m
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="flex gap-2 flex-wrap">
                    {ride.fuelingSuccess && (
                      <Badge variant="success" size="sm">🍌 Fueling ✓</Badge>
                    )}
                    {ride.hydrationSuccess && (
                      <Badge variant="info" size="sm">💧 Hydration ✓</Badge>
                    )}
                    {ride.comfortIssues && (
                      <Badge variant="warning" size="sm">⚠️ Comfort issues</Badge>
                    )}
                  </div>

                  {ride.notes && (
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                      {ride.notes}
                    </p>
                  )}
                  {ride.comfortIssues && (
                    <p className="text-sm text-yellow-700 dark:text-yellow-400 mt-1">
                      Issues: {ride.comfortIssues}
                    </p>
                  )}
                </div>

                {ride.type === 'Unplanned' && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleDeleteUnplanned(ride.id)}
                  >
                    Delete
                  </Button>
                )}
              </div>
            </Card>
          ))}
        </div>
      )}

      {isModalOpen && (
        <RideLogModal onClose={() => setIsModalOpen(false)} />
      )}
    </div>
  );
};
