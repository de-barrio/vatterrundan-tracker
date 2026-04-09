import React, { useState } from 'react';
import { useAppState } from '../hooks/useAppState';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { raceDayReminders, gearChecklist, fuelingChecklist } from '../data/trainingPlan';

export const Settings: React.FC = () => {
  const { resetData } = useAppState();
  const [gearChecked, setGearChecked] = useState<Set<number>>(new Set());
  const [fuelingChecked, setFuelingChecked] = useState<Set<number>>(new Set());

  const toggleGearItem = (index: number) => {
    const newChecked = new Set(gearChecked);
    if (newChecked.has(index)) {
      newChecked.delete(index);
    } else {
      newChecked.add(index);
    }
    setGearChecked(newChecked);
  };

  const toggleFuelingItem = (index: number) => {
    const newChecked = new Set(fuelingChecked);
    if (newChecked.has(index)) {
      newChecked.delete(index);
    } else {
      newChecked.add(index);
    }
    setFuelingChecked(newChecked);
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Settings & Resources</h2>

      {/* Race Day Reminders */}
      <Card>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
          <span className="mr-2">📋</span>
          Race Day Reminders
        </h3>
        <div className="space-y-3">
          {raceDayReminders.map((reminder, index) => (
            <div
              key={index}
              className="flex items-start p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800"
            >
              <span className="text-blue-600 dark:text-blue-400 mr-3 font-bold">•</span>
              <p className="text-sm text-gray-700 dark:text-gray-300">{reminder}</p>
            </div>
          ))}
        </div>
      </Card>

      {/* Gear Checklist */}
      <Card>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
          <span className="mr-2">🔧</span>
          Gear Checklist
          <span className="ml-auto text-sm font-normal text-gray-600 dark:text-gray-400">
            {gearChecked.size}/{gearChecklist.length} checked
          </span>
        </h3>
        <div className="space-y-2">
          {gearChecklist.map((item, index) => (
            <label
              key={index}
              className="flex items-center p-2 hover:bg-gray-50 dark:hover:bg-gray-700 rounded cursor-pointer"
            >
              <input
                type="checkbox"
                checked={gearChecked.has(index)}
                onChange={() => toggleGearItem(index)}
                className="w-4 h-4 text-primary-500 rounded focus:ring-primary-500"
              />
              <span
                className={`ml-3 text-sm ${
                  gearChecked.has(index)
                    ? 'line-through text-gray-500 dark:text-gray-500'
                    : 'text-gray-700 dark:text-gray-300'
                }`}
              >
                {item}
              </span>
            </label>
          ))}
        </div>
      </Card>

      {/* Fueling Checklist */}
      <Card>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
          <span className="mr-2">🍌</span>
          Fueling & Hydration Checklist
          <span className="ml-auto text-sm font-normal text-gray-600 dark:text-gray-400">
            {fuelingChecked.size}/{fuelingChecklist.length} checked
          </span>
        </h3>
        <div className="space-y-2">
          {fuelingChecklist.map((item, index) => (
            <label
              key={index}
              className="flex items-center p-2 hover:bg-gray-50 dark:hover:bg-gray-700 rounded cursor-pointer"
            >
              <input
                type="checkbox"
                checked={fuelingChecked.has(index)}
                onChange={() => toggleFuelingItem(index)}
                className="w-4 h-4 text-primary-500 rounded focus:ring-primary-500"
              />
              <span
                className={`ml-3 text-sm ${
                  fuelingChecked.has(index)
                    ? 'line-through text-gray-500 dark:text-gray-500'
                    : 'text-gray-700 dark:text-gray-300'
                }`}
              >
                {item}
              </span>
            </label>
          ))}
        </div>
      </Card>

      {/* Danger Zone */}
      <Card>
        <h3 className="text-lg font-semibold text-red-600 dark:text-red-400 mb-4 flex items-center">
          <span className="mr-2">⚠️</span>
          Danger Zone
        </h3>
        <div className="space-y-4">
          <div className="p-4 bg-red-50 dark:bg-red-900/20 rounded-lg border border-red-200 dark:border-red-800">
            <h4 className="font-medium text-red-900 dark:text-red-100 mb-2">
              Reset All Data
            </h4>
            <p className="text-sm text-red-700 dark:text-red-300 mb-4">
              This will delete all your progress, ride logs, and return the training plan to its
              original state. This action cannot be undone.
            </p>
            <Button variant="danger" onClick={resetData}>
              Reset Everything
            </Button>
          </div>
        </div>
      </Card>

      {/* About */}
      <Card>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">About</h3>
        <div className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
          <p>
            <strong className="text-gray-900 dark:text-white">Vätternrundan Training Tracker</strong>
          </p>
          <p>
            A simple, focused training tracker designed to help you prepare for and complete
            Vätternrundan 2026.
          </p>
          <p className="pt-2">
            <strong className="text-gray-900 dark:text-white">Event Date:</strong> June 12, 2026
          </p>
          <p>
            <strong className="text-gray-900 dark:text-white">Distance:</strong> ~300 km around
            Lake Vättern
          </p>
          <p className="pt-2">
            All data is stored locally in your browser. No account required.
          </p>
        </div>
      </Card>
    </div>
  );
};
