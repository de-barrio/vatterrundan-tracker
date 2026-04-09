# 🚴 Vätternrundan Training Tracker

A clean, responsive web app to help track your training progress toward completing Vätternrundan on June 12, 2026.

## Features

### Dashboard
- **Event countdown** - Days until race day
- **Readiness status** - Smart calculation of your preparation level
- **Quick stats** - Current week, completed rides, total distance, longest ride
- **Strengths & gaps** - What you're doing well and what needs attention
- **Milestones** - Celebrate your confidence-building achievements

### Training Plan
- **9-week structured plan** preloaded and ready to use
- Mark workouts as complete with detailed logging
- Track distance, duration, RPE, fueling, hydration, and comfort issues
- Visual progress bars for each week
- Expand/collapse weeks for easy navigation

### Ride Log
- View all completed workouts and unplanned rides
- Add manual ride entries for extra training sessions
- Filter by planned vs unplanned
- Track comprehensive ride data including elevation

### Progress & Analytics
- **Weekly distance charts** - Compare planned vs actual
- **Longest ride progression** - Watch your endurance build
- **Sessions by type** - See your training variety
- **Milestone tracker** - Visual achievement system

### Settings & Resources
- **Race day reminders** - Key tactics for event day
- **Gear checklist** - Don't forget anything important
- **Fueling checklist** - Nutrition and hydration essentials
- **Data reset** - Start fresh if needed

## Tech Stack

- **React 18** with TypeScript for type safety
- **Tailwind CSS** for clean, modern styling
- **React Router** for navigation
- **Recharts** for data visualization
- **date-fns** for date handling
- **localStorage** for data persistence (no backend needed)

## Getting Started

### Prerequisites
- Node.js 18+ and npm

### Installation

1. Navigate to the project directory:
```bash
cd vatterrundan-tracker
```

2. Install dependencies (if not already installed):
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser to the URL shown (typically `http://localhost:5173`)

### Building for Production

```bash
npm run build
```

The production-ready files will be in the `dist/` directory.

## How to Use

### First Time Setup
The app comes preloaded with a 9-week training plan. On first load:
1. Navigate through the pages using the top menu
2. View your training plan under "Training Plan"
3. Mark workouts as complete by checking them off
4. Log workout details (distance, duration, RPE, fueling, etc.)

### Tracking Progress
1. **Complete workouts** by checking them in the Training Plan page
2. **Add unplanned rides** via the Ride Log page
3. **Monitor readiness** on the Dashboard
4. **View analytics** on the Progress page

### Race Day Prep
Visit the Settings page for:
- Race day tactical reminders
- Pre-race gear checklist
- Fueling and hydration checklist

## Training Plan Structure

The preloaded 9-week plan includes:
- **Week 1-2**: Base building (70-90 km long rides)
- **Week 3-5**: Progressive overload (110-160 km)
- **Week 6-7**: Peak training (180-200 km)
- **Week 8**: Taper begins (100-110 km)
- **Week 9**: Final taper and race day

## Readiness Calculation

The app calculates your readiness based on:
- **Completion rate** - % of planned sessions completed
- **Longest ride** - Have you hit key distance milestones?
- **Back-to-back weekends** - Can you handle consecutive days?
- **Fueling practice** - Have you tested your nutrition strategy?
- **Training consistency** - Are you showing up regularly?

### Readiness Levels
- **Strong (90-100%)**: 75%+ completion rate + 180 km+ ride completed
- **Moderate (60-89%)**: 60%+ completion rate + 130 km+ ride completed
- **Low (<60%)**: Below moderate thresholds

## Data Storage

All data is stored locally in your browser using localStorage:
- No account required
- No data sent to servers
- Data persists between sessions
- Use "Reset All Data" in Settings to start fresh

## Dark Mode

Toggle dark mode using the moon/sun icon in the top-right corner.

## Browser Compatibility

Works best in modern browsers:
- Chrome/Edge 90+
- Firefox 88+
- Safari 14+

## Project Structure

```
src/
├── components/        # Reusable UI components
│   ├── common/       # Buttons, cards, badges, progress bars
│   ├── Dashboard/    # Dashboard-specific components
│   ├── TrainingPlan/ # Training plan components (WorkoutModal)
│   ├── RideLog/      # Ride log components (RideLogModal)
│   └── Layout/       # App layout and navigation
├── pages/            # Main page components
├── hooks/            # Custom React hooks (localStorage, state)
├── utils/            # Helper functions (calculations, readiness, milestones)
├── types/            # TypeScript interfaces
└── data/             # Training plan data and constants
```

## Tips for Success

1. **Log workouts immediately** - Don't rely on memory
2. **Practice fueling** - Test your race-day nutrition on long rides
3. **Note comfort issues** - Address problems before race day
4. **Trust the plan** - Consistency matters more than perfection
5. **Focus on finishing** - This is about completing, not competing

## About Vätternrundan

- **Distance**: ~300 km around Lake Vättern, Sweden
- **Event Date**: June 12, 2026
- **Goal**: Complete the ride and enjoy the experience!

## License

This is a personal training tracker. Feel free to adapt it for your own goals!

---

**Good luck with your training! You've got this! 💪🚴**
