import type { TrainingWeek, Workout, Milestone } from '../types';

const createWorkout = (
  weekNumber: number,
  day: string,
  type: Workout['type'],
  notes: string,
  targetDurationMin?: number,
  targetDurationMax?: number,
  targetDistanceKm?: number
): Workout => ({
  id: `w${weekNumber}-${day.toLowerCase().slice(0, 3)}`,
  weekNumber,
  day,
  type,
  notes,
  targetDurationMin,
  targetDurationMax,
  targetDistanceKm,
  completed: false,
});

export const initialTrainingPlan: TrainingWeek[] = [
  // Week 1
  {
    weekNumber: 1,
    workouts: [
      createWorkout(1, 'Tuesday', 'easy', '45 min easy spin', 45),
      createWorkout(1, 'Wednesday', 'moderate', '60 min moderate', 60),
      createWorkout(1, 'Saturday', 'long', '70 km long ride', undefined, undefined, 70),
      createWorkout(1, 'Sunday', 'recovery', '45–60 min recovery', 45, 60),
    ],
  },
  // Week 2
  {
    weekNumber: 2,
    workouts: [
      createWorkout(2, 'Tuesday', 'easy', '60 min easy', 60),
      createWorkout(2, 'Wednesday', 'moderate', '75 min moderate', 75),
      createWorkout(2, 'Saturday', 'long', '90 km long ride', undefined, undefined, 90),
      createWorkout(2, 'Sunday', 'recovery', '60 min recovery', 60),
    ],
  },
  // Week 3
  {
    weekNumber: 3,
    workouts: [
      createWorkout(3, 'Tuesday', 'moderate', '60 min', 60),
      createWorkout(3, 'Wednesday', 'tempo', '75–90 min with light tempo', 75, 90),
      createWorkout(3, 'Saturday', 'long', '110 km long ride', undefined, undefined, 110),
      createWorkout(3, 'Sunday', 'easy', '60–75 min easy', 60, 75),
    ],
  },
  // Week 4
  {
    weekNumber: 4,
    workouts: [
      createWorkout(4, 'Tuesday', 'easy', '60 min easy', 60),
      createWorkout(4, 'Wednesday', 'steady', '90 min steady', 90),
      createWorkout(4, 'Saturday', 'long', '130 km long ride', undefined, undefined, 130),
      createWorkout(4, 'Sunday', 'recovery', '60 min recovery', 60),
    ],
  },
  // Week 5
  {
    weekNumber: 5,
    workouts: [
      createWorkout(5, 'Tuesday', 'moderate', '60 min', 60),
      createWorkout(5, 'Wednesday', 'tempo', '90 min with optional tempo blocks', 90),
      createWorkout(5, 'Saturday', 'long', '150–160 km long ride', undefined, undefined, 155),
      createWorkout(5, 'Sunday', 'easy', '60–75 min easy', 60, 75),
    ],
  },
  // Week 6
  {
    weekNumber: 6,
    workouts: [
      createWorkout(6, 'Tuesday', 'easy', '60 min easy', 60),
      createWorkout(6, 'Wednesday', 'moderate', '75–90 min', 75, 90),
      createWorkout(6, 'Saturday', 'long', '180 km long ride', undefined, undefined, 180),
      createWorkout(6, 'Sunday', 'recovery', '60 km recovery ride', undefined, undefined, 60),
    ],
  },
  // Week 7
  {
    weekNumber: 7,
    workouts: [
      createWorkout(7, 'Tuesday', 'moderate', '60 min', 60),
      createWorkout(7, 'Wednesday', 'moderate', '75 min', 75),
      createWorkout(7, 'Saturday', 'long', '180–200 km long ride (cap at 180)', undefined, undefined, 180),
      createWorkout(7, 'Sunday', 'rest', 'Rest or 45 min spin', 0, 45),
    ],
  },
  // Week 8
  {
    weekNumber: 8,
    workouts: [
      createWorkout(8, 'Tuesday', 'moderate', '60 min', 60),
      createWorkout(8, 'Wednesday', 'moderate', '60–75 min', 60, 75),
      createWorkout(8, 'Saturday', 'long', '100–110 km', undefined, undefined, 105),
      createWorkout(8, 'Sunday', 'easy', '45 min easy', 45),
    ],
  },
  // Week 9
  {
    weekNumber: 9,
    workouts: [
      createWorkout(9, 'Monday', 'rest', 'Rest', 0),
      createWorkout(9, 'Tuesday', 'easy', '45 min easy', 45),
      createWorkout(9, 'Wednesday', 'tempo', '45 min with a few short pickups', 45),
      createWorkout(9, 'Thursday', 'rest', 'Rest', 0),
      createWorkout(9, 'Friday', 'easy', '30 min very easy spin', 30),
      createWorkout(9, 'Saturday', 'long', 'EVENT DAY - Vätternrundan!', undefined, undefined, 300),
    ],
  },
];

export const initialMilestones: Milestone[] = [
  {
    id: 'first-100km',
    name: 'First 100 km ride',
    description: 'Complete your first ride of 100 km or more',
    achieved: false,
    targetValue: 100,
  },
  {
    id: 'first-150km',
    name: 'First 150 km ride',
    description: 'Complete your first ride of 150 km or more',
    achieved: false,
    targetValue: 150,
  },
  {
    id: 'first-180km',
    name: 'First 180 km ride',
    description: 'Complete your first ride of 180 km or more',
    achieved: false,
    targetValue: 180,
  },
  {
    id: 'back-to-back-weekend',
    name: 'Back-to-back weekend',
    description: 'Complete a long ride on Saturday followed by a recovery ride on Sunday',
    achieved: false,
  },
  {
    id: 'fueling-practice',
    name: 'Fueling practiced',
    description: 'Successfully practice fueling on at least 3 long rides',
    achieved: false,
    targetValue: 3,
  },
  {
    id: 'consistency-week',
    name: 'Perfect week',
    description: 'Complete all planned workouts in a single week',
    achieved: false,
  },
];

export const EVENT_DATE = '2026-06-12';

export const raceDayReminders = [
  'Pace easy in the first 50 km – save energy for later',
  'Eat something every 30–45 minutes',
  'Drink regularly – don\'t wait until you\'re thirsty',
  'No new gear on event day – use only tested equipment',
  'Focus on finishing, not time – enjoy the experience',
  'Have fun and take in the scenery around Vättern!',
];

export const gearChecklist = [
  'Bike in good working order',
  'Spare tubes (2+)',
  'Tire levers',
  'Pump or CO2 cartridges',
  'Multi-tool',
  'Chain quick link',
  'Helmet',
  'Cycling shoes and pedals checked',
  'Cycling kit (tested, comfortable)',
  'Arm and leg warmers',
  'Rain jacket',
  'Sunglasses',
  'Sunscreen',
  'Gloves',
];

export const fuelingChecklist = [
  'Energy bars (6-8)',
  'Energy gels (4-6)',
  'Electrolyte drink mix',
  'Salt tabs or electrolyte caps',
  'Real food (banana, sandwich)',
  'Water bottles (2)',
  'Cash for aid stations',
];
