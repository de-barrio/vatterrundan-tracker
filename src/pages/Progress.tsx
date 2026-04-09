import React from 'react';
import { useAppState } from '../hooks/useAppState';
import { Card } from '../components/common/Card';
import { Badge } from '../components/common/Badge';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import {
  getWeeklyDistance,
  getLongestRideProgression,
  getSessionsByType,
} from '../utils/calculations';
import { format, parseISO } from 'date-fns';

export const Progress: React.FC = () => {
  const { state } = useAppState();
  const { trainingWeeks, milestones } = state;

  const weeklyData = getWeeklyDistance(trainingWeeks);
  const longestRideData = getLongestRideProgression(trainingWeeks);
  const sessionsByType = getSessionsByType(trainingWeeks);

  const sessionTypeData = Object.entries(sessionsByType).map(([type, count]) => ({
    type: type.charAt(0).toUpperCase() + type.slice(1),
    count,
  }));

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Progress & Analytics</h2>

      {/* Weekly Distance Chart */}
      <Card>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Weekly Distance: Planned vs Actual
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={weeklyData}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-gray-300 dark:stroke-gray-600" />
            <XAxis
              dataKey="week"
              label={{ value: 'Week', position: 'insideBottom', offset: -5 }}
              className="text-gray-700 dark:text-gray-300"
            />
            <YAxis
              label={{ value: 'Distance (km)', angle: -90, position: 'insideLeft' }}
              className="text-gray-700 dark:text-gray-300"
            />
            <Tooltip
              contentStyle={{
                backgroundColor: 'rgba(255, 255, 255, 0.95)',
                border: '1px solid #ccc',
                borderRadius: '8px',
              }}
            />
            <Legend />
            <Bar dataKey="planned" fill="#94a3b8" name="Planned" />
            <Bar dataKey="actual" fill="#0ea5e9" name="Actual" />
          </BarChart>
        </ResponsiveContainer>
      </Card>

      {/* Longest Ride Progression */}
      <Card>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Longest Ride Progression
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={longestRideData}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-gray-300 dark:stroke-gray-600" />
            <XAxis
              dataKey="week"
              label={{ value: 'Week', position: 'insideBottom', offset: -5 }}
              className="text-gray-700 dark:text-gray-300"
            />
            <YAxis
              label={{ value: 'Distance (km)', angle: -90, position: 'insideLeft' }}
              className="text-gray-700 dark:text-gray-300"
            />
            <Tooltip
              contentStyle={{
                backgroundColor: 'rgba(255, 255, 255, 0.95)',
                border: '1px solid #ccc',
                borderRadius: '8px',
              }}
            />
            <Legend />
            <Line
              type="monotone"
              dataKey="distance"
              stroke="#10b981"
              strokeWidth={3}
              name="Longest Ride"
              dot={{ r: 5 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </Card>

      {/* Sessions by Type */}
      <Card>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Completed Sessions by Type
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={sessionTypeData} layout="horizontal">
            <CartesianGrid strokeDasharray="3 3" className="stroke-gray-300 dark:stroke-gray-600" />
            <XAxis type="number" className="text-gray-700 dark:text-gray-300" />
            <YAxis
              type="category"
              dataKey="type"
              className="text-gray-700 dark:text-gray-300"
            />
            <Tooltip
              contentStyle={{
                backgroundColor: 'rgba(255, 255, 255, 0.95)',
                border: '1px solid #ccc',
                borderRadius: '8px',
              }}
            />
            <Bar dataKey="count" fill="#8b5cf6" name="Sessions" />
          </BarChart>
        </ResponsiveContainer>
      </Card>

      {/* All Milestones */}
      <Card>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
          <span className="mr-2">🏆</span>
          Milestones
        </h3>
        <div className="space-y-3">
          {milestones.map((milestone) => (
            <div
              key={milestone.id}
              className={`flex items-start p-4 rounded-lg border ${
                milestone.achieved
                  ? 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800'
                  : 'bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700'
              }`}
            >
              <div className="mr-3 text-2xl">
                {milestone.achieved ? '✓' : '○'}
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <h4
                    className={`font-medium ${
                      milestone.achieved
                        ? 'text-green-900 dark:text-green-100'
                        : 'text-gray-900 dark:text-white'
                    }`}
                  >
                    {milestone.name}
                  </h4>
                  {milestone.achieved ? (
                    <Badge variant="success">Achieved</Badge>
                  ) : (
                    <Badge variant="neutral">Not yet</Badge>
                  )}
                </div>
                <p
                  className={`text-sm mt-1 ${
                    milestone.achieved
                      ? 'text-green-700 dark:text-green-300'
                      : 'text-gray-600 dark:text-gray-400'
                  }`}
                >
                  {milestone.description}
                </p>
                {milestone.achieved && milestone.achievedDate && (
                  <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                    Achieved on {format(parseISO(milestone.achievedDate), 'MMM d, yyyy')}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};
